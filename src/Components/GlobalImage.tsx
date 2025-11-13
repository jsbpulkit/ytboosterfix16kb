import React from 'react';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

interface ImageArray {
    source:string|object,
    width: number|"100%"|"auto",
    height: number|"100%"|"auto",
    borderRadius?:number,
} 

const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';



export default function Img({source,width,height,borderRadius}:ImageArray) {
  return (
    <View style={{width,height,borderRadius,overflow:"hidden"}}>
      <Image
        style={{width:"100%",height:"100%"}}
        source={source}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
    </View>
  );
}