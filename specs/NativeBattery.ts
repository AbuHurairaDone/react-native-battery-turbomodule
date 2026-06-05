import type { TurboModule } from 'react-native'
import {TurboModuleRegistry} from 'react-native'
import type {EventEmitter} from 'react-native/Libraries/Types/CodegenTypes';

export interface Spec extends TurboModule{
    getBattery(): number;
    getDeviceName(): string;
    // event
    addListener(eventName: string): void;
    removeListeners(count: number): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('Battery');