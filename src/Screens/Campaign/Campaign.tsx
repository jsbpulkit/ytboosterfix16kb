import { View, SafeAreaView, Dimensions, Platform, ActivityIndicator } from "react-native";
import React, { useRef, useState } from "react";
import BoardToast from "../../Components/BoardToast";
import HOC from "../../Components/HOC/HOC";
import WebView from "react-native-webview";
import { useSelector } from "react-redux";
import { RootState } from "../../Redux/Store";
import { useSelectedRoute } from "../../context/RouteContext";
import { StackNavigationProp } from "@react-navigation/stack";
import { ParamListBase, RouteProp } from "@react-navigation/native";

type Props = {
  navigation: StackNavigationProp<ParamListBase, "Campaign">;
  route: RouteProp<any, any>;
  style: any;
};

const Campaign: React.FC<Props> = ({ style }) => {

  const { selectedRoute } = useSelectedRoute();
  const webViewRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string>("");

  const { user } = useSelector((state: RootState) => state.AuthSlice);
  let currentUser = user?.user?.user;

  const token = encodeURIComponent(
    JSON.stringify({
      email: currentUser.email,
      name: currentUser.name,
      page: selectedRoute,
      device: true,
    })
  );

  const handleMessage = (event: any) => {
    const message = event.nativeEvent.data;
    setMsg(message);
    console.log("Message from WebView:", message);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ height: style.height, width: Dimensions.get("screen").width }}>
        
        {loading && (
          <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center" }}>
            <ActivityIndicator size="large" />
          </View>
        )}

        <WebView
          ref={webViewRef}
          source={{ uri: `https://youtubeboosters.com/my-capmaign?token=${token}` }}
          style={{ flex: 1 }}
          domStorageEnabled
          thirdPartyCookiesEnabled
          onMessage={handleMessage}
          userAgent="Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7_2)"
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          onError={(e) => console.log("WebView Error:", e.nativeEvent)}
        />
      </View>

      {msg && <BoardToast title={msg} />}
    </SafeAreaView>
  );
};

export default HOC(Campaign);
