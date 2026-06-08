import { Text, View, StatusBar } from 'react-native';
import NativeBattery from './specs/NativeBattery';
import { NativeEventEmitter } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  const [battery, setBattery] = useState(0);

  (console as any).time("JSI Trace: getDeviceName");
  const deviceName = NativeBattery.getDeviceName();
  (console as any).timeEnd("JSI Trace: getDeviceName");
  // console.time("JSI Trace: getDeviceName");
  
  // console.log(2)

  useEffect(() => {
    setBattery(NativeBattery.getBattery());
    const emiter = new NativeEventEmitter(NativeBattery);
    const sub = emiter.addListener('batteryChanged', (l)=>{setBattery(l)})
    return ()=>sub.remove()
  }, []);

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        backgroundColor: 'white',
      }}>
        <StatusBar backgroundColor={'blue'} />
        <Text 
          style={{
            fontWeight:'700',
            fontSize:24,
            paddingTop:20
          }}>
              {deviceName}
          </Text>
      <View style={{ flexDirection: 'row',flex:1 ,alignItems: 'center' }}>
        <View
          style={{
            width: '70%',
            height: 150,
            backgroundColor: 'blue',
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden', // Ensures the dark blue fill respects the border radius
          }}>
          {/* Dark blue filling block */}
          <View 
            style={{
              position: 'absolute',
              margin:10,
              borderRadius: 20,
              left: 0,
              top: 0,
              bottom: 0,
              width: `${battery}%`, // Dynamic increase based on battery state
              backgroundColor: 'darkblue',
            }} 
          />
          <Text
            style={{
              fontSize: 72,
              color: '#fff',
              fontWeight: '900',
              paddingLeft:25
            }}>
            {battery}%
          </Text>
        </View>

        <View
          style={{
            width: '10%',
            height: 80,
            backgroundColor: 'blue',
            borderTopRightRadius: 15,
            borderBottomRightRadius: 15,
          }}
        />
      </View>
    </View>
  );
}