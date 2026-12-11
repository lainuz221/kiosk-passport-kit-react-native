# Notes on Passport Kiosk Self-Service Check, built with React Native TypeScript

> Confirm a traveller at a self-service passport kiosk.

**Engine:** React Native module, on device  
**Deployment:** Offline on device  
**Language:** TypeScript  
**SDK repo:** [Face-Recognition-SDK-ReactNative](https://github.com/FaceOnLive/Face-Recognition-SDK-ReactNative)

## How it works

```
Camera  ->  App (TypeScript)  ->  FaceOnLive engine on device  ->  decision
```

The SDK does the biometric work on-premise. This project only moves data between the screen and the SDK and turns the result into a decision.

## Run it

1. Run `npm install`.
2. Link the `face-recognition-sdk` module as described in its README.
3. Run `npx react-native run-android` or `run-ios`.

## Troubleshooting

- **Activation fails.** Licenses are bound to the app ID or bundle ID. Check that the key was issued for this app.
- **UI freezes.** Run engine calls on a background thread, never the main thread.

## Files

- `App.tsx`
- `src/useVerification.ts`
- `package.json`

## About the use case

Kiosks need a live face match and a document read. Show the result on screen and hand off to staff on failure.

This is a starting point, not a finished product. Tune the match and liveness thresholds to your own risk policy.
