import { 
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    TextInput,
    StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useRouter } from "expo-router";

export default function forgotPassword(){
    return(
        <>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <View style={styles.content}>
                    <TouchableOpacity style={styles.backButton}
                        onPress={()=> router.navigate('/(tabs)/login')}
                    >
                        <Ionicons name='chevron-back' size={24} color={"black"}/>
                    </TouchableOpacity>
                    <Text style={styles.title}> Forget Password</Text>
                    <TouchableOpacity>
                        <Ionicons name='headset' size={24} color={"black"}/>
                    </TouchableOpacity>
            </View>
                
            <View style={styles.container}>
                <Text style={styles.headerText}>First, what's your email?</Text>
                <Text style={styles.subText}> Email address should be your registered email</Text> 

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#9ca3af"
                    keyboardType="email-address"
                />

                <View style={styles.loginContainer}>
                    <Text>Remember password?</Text>
                    <TouchableOpacity onPress={() => router.navigate('/(tabs)/login')}>
                        <Text style={{color: '#00a3c4'}}>Log in</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.loginButton}>
                    <Text style={styles.loginText}>Submit</Text>
                </TouchableOpacity>
            </View>
        </>
    )
}


const styles = StyleSheet.create({
    content:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-between",
        marginTop: 40,
        borderBottomWidth:1,
        paddingHorizontal: 25,
        paddingBottom: 10,
        borderBottomColor: '#eaecefff',
    },
    container:{
        flex: 1,
        paddingHorizontal: 25,
    },
    backButton: {
        marginTop: 10,
        marginBottom: 10,
    },
    title:{
        fontSize: 20,
        fontWeight: '600',
    },
    headerText: {
        fontSize: 22,
        fontWeight: '700',
        textAlign:'center',
        marginTop: 40,
    },
    subText: {
        fontSize: 13,
        color: '#9ca3af',
        marginTop: 4,
        textAlign:'center'
    },
    input: {
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 15,
        marginTop: 40,
        fontSize: 16,
        color: '#111827',
    },
    loginContainer:{
        flexDirection: 'row', 
        justifyContent:'center', 
        gap: 5,
        marginTop: 20,
        fontSize: 13,
        marginBottom: 300,
    },
    loginButton: {
        backgroundColor: '#9ca3af',
        borderRadius: 30,
        alignItems: 'center',
        paddingVertical: 15,
        marginTop: 40,
    },
    loginText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
})