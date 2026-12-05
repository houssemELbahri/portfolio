---
title: Building react-native-device-health: a Turbo Module from scratch
description: How I built and published a Turbo Module that tells React Native when the phone is hot, saving power or low on memory.
date: 2026-12-04
tags: Native modules, React Native
project: react-native-device-health
draft: false
---

## The problem: your app doesn't know the phone is struggling

A phone that is hot, low on memory or in Low Power Mode still runs your React Native app at full speed. The app keeps playing HD video, polling the network and filling caches. The device then throttles the CPU, the OS kills the app in the background, or the battery drains faster than the user expects.

The native platforms report all of this. iOS posts thermal, power and memory notifications. Android has thermal listeners, power-save broadcasts and trim-memory callbacks. React Native gives you none of it out of the box, so JavaScript can't react.

I had a second reason. I'd used React Native for years but the native side stayed a black box. Every time I read about the New Architecture, I forgot it a week later. So I built **react-native-device-health** from scratch: one real Turbo Module, written by hand on iOS and Android, published to npm.

## The solution: device health as a hook

react-native-device-health exposes the phone's state to JavaScript with one API that works the same on iOS and Android.

| Function | Returns | Type |
| --- | --- | --- |
| `getThermalState()` | `nominal` · `fair` · `serious` · `critical` | sync |
| `isLowPowerMode()` | `boolean` | sync |
| `getStorageInfo()` | `{ free, total }` in bytes | async |
| `getCacheSize()` | cache size in bytes | async |
| `clearCache()` | `void` | async |
| `getSnapshot()` | thermal, power, storage and cache in one call | async |
| `addThermalStateListener` / `addLowPowerModeListener` / `addMemoryWarningListener` | a subscription you `.remove()` | events |

Most apps only need the hook. It reads the current state, subscribes to the three events and refreshes when the app returns to the foreground:

```tsx
const { thermal, lowPowerMode, lastMemoryWarning } = useDeviceHealth();

const quality =
  thermal === 'serious' || thermal === 'critical' || lowPowerMode
    ? '480p'
    : '1080p';
```

That's the whole idea: the app lowers video quality, pauses background work or frees memory when the device asks for it.

## Why a Turbo Module

I chose a plain Turbo Module because it is the closest thing to React Native's own internals. Nothing hides the plumbing, which was the point.

In the New Architecture, JavaScript calls native code through **JSI** instead of the old JSON bridge. You write one TypeScript spec, and **Codegen** generates the C++ and the native base classes from it. Both platforms then implement the same contract, and a wrong type fails at build time, not at runtime.

It also allows **synchronous** calls. `getThermalState()` returns a string immediately, with no promise, because reading a flag is instant.

The alternatives I considered:

- **Expo Modules:** a nicer Swift and Kotlin DSL, great for Expo apps, but it hides the Codegen layer I wanted to learn.
- **Nitro Modules:** very fast, with direct Swift and Kotlin through C++, but a third-party layer on top of the basics.

My plan is to rebuild the same library later with Expo Modules and Nitro and compare the three.

## One API over two platforms

The hardest design work was making iOS and Android say the same thing. The platforms name and count things differently, so I picked the iOS vocabulary and mapped Android onto it.

| Concept | iOS source | Android source | Library value |
| --- | --- | --- | --- |
| Thermal: cool | `.nominal` | `THERMAL_STATUS_NONE` | `nominal` |
| Thermal: warm | `.fair` | `LIGHT`, `MODERATE` | `fair` |
| Thermal: hot | `.serious` | `SEVERE` | `serious` |
| Thermal: throttling | `.critical` | `CRITICAL`, `EMERGENCY`, `SHUTDOWN` | `critical` |
| Power saving | Low Power Mode | Battery Saver (`isPowerSaveMode`) | `lowPowerMode` |
| Memory pressure | one memory warning | `onTrimMemory` levels, `onLowMemory` | `low` · `critical` |

A few rules came out of this:

- **Android below API 29 has no thermal API**, so `getThermalState()` returns `nominal` there instead of failing.
- **iOS sends a single memory warning**, so it always maps to `critical`. Android's finer levels map to `low` or `critical`.
- **Web gets a fallback** that throws a clear `NOT_SUPPORTED` error instead of crashing on a missing module.

## Implementation

On the TypeScript side, the library has three layers: the spec, a typed wrapper and the hook. The native modules on iOS and Android implement the spec.

### 1. The spec

Everything starts from one file. Codegen reads it and generates the native base classes both platforms must implement.

```ts src/NativeDeviceHealth.ts
export interface Spec extends TurboModule {
  getThermalState(): string;
  isLowPowerMode(): boolean;
  getStorageInfo(): Promise<StorageInfo>;
  getCacheSize(): Promise<number>;
  clearCache(): Promise<void>;
  getSnapshot(): Promise<DeviceSnapshot>;
  readonly onThermalChange: CodegenTypes.EventEmitter<string>;
  readonly onLowPowerModeChange: CodegenTypes.EventEmitter<boolean>;
  readonly onMemoryWarning: CodegenTypes.EventEmitter<string>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('DeviceHealth');
```

The `readonly` event emitters are the modern way to send events: Codegen generates an `emitOn…` method on each platform.

Methods that read a flag are sync, because they return instantly. Methods that touch the disk return a promise, so the native side can run them off the JS thread.

### 2. A typed wrapper

The spec uses plain `string` values, because that's what Codegen understands. The wrapper narrows them to literal types and exposes one function per event:

```ts src/deviceHealth.native.ts
export type ThermalState = 'nominal' | 'fair' | 'serious' | 'critical';
export type MemoryWarningLevel = 'low' | 'critical';

export function getThermalState(): ThermalState {
  return NativeDeviceHealth.getThermalState() as ThermalState;
}

export function addThermalStateListener(
  listener: (state: ThermalState) => void
): EventSubscription {
  return NativeDeviceHealth.onThermalChange((state) =>
    listener(state as ThermalState)
  );
}

export function addMemoryWarningListener(
  listener: (level: MemoryWarningLevel) => void
): EventSubscription {
  return NativeDeviceHealth.onMemoryWarning((level) =>
    listener(level as MemoryWarningLevel)
  );
}
```

The wrapper lives in `deviceHealth.native.ts`. A twin file, `deviceHealth.ts`, is picked on web and throws a clear `NOT_SUPPORTED` error instead of crashing on a missing native module.

### 3. The hook

`useDeviceHealth` reads the current values, subscribes to the three events and refreshes when the app comes back to the foreground, because events can be missed while it's in the background.

```ts src/useDeviceHealth.ts
export function useDeviceHealth(): DeviceHealthState {
  const [thermal, setThermal] = useState(getThermalState);
  const [lowPowerMode, setLowPowerMode] = useState(isLowPowerMode);
  const [lastMemoryWarning, setLastMemoryWarning] =
    useState<MemoryWarning | null>(null);

  useEffect(() => {
    const subscriptions = [
      addThermalStateListener(setThermal),
      addLowPowerModeListener(setLowPowerMode),
      addMemoryWarningListener((level) =>
        setLastMemoryWarning({ level, timestamp: Date.now() })
      ),
      AppState.addEventListener('change', (state) => {
        if (state === 'active') {
          setThermal(getThermalState());
          setLowPowerMode(isLowPowerMode());
        }
      }),
    ];
    return () => subscriptions.forEach((s) => s.remove());
  }, []);

  return { thermal, lowPowerMode, lastMemoryWarning };
}
```

Passing `getThermalState` to `useState` without calling it makes the first read lazy: it runs once, on the first render only.

## What I learned and what's next

Building one module by hand taught me more than months of reading about the New Architecture.

- **The spec is the contract.** Codegen turns one TypeScript file into the native classes, so most native code is filling in generated methods.
- **iOS and Android follow the same pattern.** You subscribe on init, emit events, clean up on teardown, and move slow work off the JS thread.
- **Lifecycle matters.** A listener you forget to remove is a leak or a crash.
- **Sync is for instant work only.** Anything that touches the disk or network returns a promise.

Next, I'll add a Swift adapter on iOS, write tests and rebuild the library with Expo Modules and Nitro to compare them.

### Try it

```sh
npm install react-native-device-health
cd ios && pod install
```

It needs React Native's New Architecture. Expo apps need a development build.

- [npm package](https://www.npmjs.com/package/react-native-device-health)
- [GitHub repository](https://github.com/houssemELbahri/react-native-device-health)

If you try it, issues and pull requests are welcome.
