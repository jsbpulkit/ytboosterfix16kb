// import React from 'react';
// import { View } from 'react-native';
// import Footer from './Footer/Footer';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const HOC = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
//   return (props: P) => {
//     const insets = useSafeAreaInsets();
//      console.log("insets", insets);

//     return (
//       <View style={{ flex: 1, paddingBottom: insets.bottom || 10 }}>
//         <WrappedComponent {...props} />
//         <Footer />
//       </View>
//     );
//   };
// };

// export default HOC;




import { View, Dimensions } from 'react-native'
import React from 'react'
import Footer from './Footer/Footer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const HOC = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
    return (props:P) => {
        const insets = useSafeAreaInsets();
        const screenHeight = Dimensions.get('screen').height;
        const contentHeight = screenHeight - (insets.bottom > 0 ? insets.bottom : 10);

        return (
            <View style={{ flex: 1, minHeight: screenHeight, position: 'relative' }}>
                <WrappedComponent {...props} style={{ height: contentHeight, flex: 1 }}/>
                {/* Footer */}
                <Footer/>
            </View>
        )
    };
}

export default HOC