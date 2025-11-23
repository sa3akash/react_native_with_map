import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Camera,
  CameraRef,
  MapView,
  MarkerView,
  UserLocation, // <-- Import UserLocation
} from '@maplibre/maplibre-react-native';
import Geolocation from '@react-native-community/geolocation';

const Signin = () => {
  const [currentPosition, setcurrentPosition] = useState<
    [number, number] | undefined
  >(undefined);

  const cameraRef = useRef<CameraRef | null>(null);

  useEffect(() => {

    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        // MapLibre uses [longitude, latitude] format
        setcurrentPosition([longitude, latitude]); 
      },
      error => {
        console.error('Error getting current position', error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );

    // 2. Set up continuous position watching (optional, but good for a map app)
    const watchId = Geolocation.watchPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setcurrentPosition([longitude, latitude]);
      },
      error => {
        console.error('Error watching position', error);
      },
      { enableHighAccuracy: true, distanceFilter: 10 },
    );

    // Cleanup function
    return () => Geolocation.clearWatch(watchId);

  }, []);

  useEffect(() => {
    // 3. Fly to the current position when it changes
    if (cameraRef.current && currentPosition) {
      cameraRef.current.flyTo(currentPosition, 1000);
    }
  }, [currentPosition]);

  return (
    <View style={styles.page}>
      <MapView
        style={styles.map}
        attributionEnabled={false}
        mapStyle={'https://tiles.openfreemap.org/styles/positron'}

      />
      {currentPosition && (
        <>
          <Camera
            ref={cameraRef

            }
            centerCoordinate={currentPosition}
            zoomLevel={15}
          />  
          <UserLocation />
        </>
      )}
    </View>
  );
};

export default Signin;

const styles = StyleSheet.create({
  page: {
    flex: 1,
    position: "relative"
  },
  map: {
    flex: 1,
  },
});