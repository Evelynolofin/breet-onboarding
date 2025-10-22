import { 
    View,
    StyleSheet,
    Text,
    TouchableOpacity,
    Image,
    StatusBar,
 } from "react-native";
import { FontAwesome } from '@expo/vector-icons';
import { router, useRouter } from "expo-router";

export default function country() {
    return(
        <>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <View style={styles.container}>
                <Text style={styles.headerText}>Where are you from?</Text>
                <View style={{marginTop: 40, marginBottom: 380}}>
                    <TouchableOpacity style={styles.nig}
                    onPress={() => router.navigate('/(tabs)/createAccount')}          
                    >
                        <View style={{flexDirection: 'row',alignItems: 'center', gap: 5}}>
                            <Image
                            source={require("@/assets/images/nigeria.png")}
                            resizeMode="contain"
                            />
                            <Text style={styles.subText}>Nigeria</Text>
                        </View>
                        <FontAwesome name="angle-double-right" size={28} color="black"/>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.ghana}
                    onPress={() => router.navigate('/(tabs)/createAccount')}
                    >
                        <View style={{flexDirection: 'row',alignItems: 'center', gap: 5}}>
                            <Image
                            source={require("@/assets/images/ghana.png")}
                            resizeMode="contain"
                            />
                            <Text style={styles.subText}>Ghana</Text>
                        </View>
                        <FontAwesome name="angle-double-right" size={28} color="black"/>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={{flexDirection:'row', alignItems: 'center', justifyContent: 'center', gap:10,}}
                    onPress={() => router.navigate('/(tabs)/login')}
                >
                    <Text style={styles.loginText}>I already have an account</Text>
                    <FontAwesome name="angle-double-right" size={28} color="white"/>
                </TouchableOpacity>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#052B4F",
        paddingHorizontal: 25
    },
    nig:{
        backgroundColor: "white",
        paddingHorizontal:20,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 40,
    },
    ghana:{
        backgroundColor: "white",
        marginTop: 15,
        paddingHorizontal:20,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 40,
    },
    headerText:{
        fontSize: 22,
        fontWeight: '700',
        color: 'white',
        marginTop: 100,
    },
    subText:{
        fontSize: 18,
    },
    loginText: {
        fontSize: 16,
        color: 'white'
    },
})