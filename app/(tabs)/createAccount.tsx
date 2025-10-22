import { 
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    StatusBar,
    TextInput,
    Image,
    Modal,
    FlatList
 } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useRouter } from "expo-router";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";


export default function country() {
    const [selectedCurrency, setSelectedCurrency] = useState(
        {code: 'NGN', 
         Image: require('@/assets/images/nigeria.png'),
         dialCode: '+234',
        });
    const [openDropdown, setOpenDropdown] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const router = useRouter();

  const currencies = [
    {   name: 'Nigeria', 
        code: 'NGN',
        Image: require('@/assets/images/nigeria.png'),
        dialCode: '+234',
    },
    {   name: 'Ghana', 
        code: 'GHS', 
        Image: require('@/assets/images/ghana.png'),
        dialCode: '+233',
    },
  ];
    return(
        <>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <View style={styles.content}>
                <TouchableOpacity style={styles.backButton}
                    onPress={()=> router.navigate('/(tabs)/country')}
                 >
                    <Ionicons name='chevron-back' size={24} color={"black"}/>
                </TouchableOpacity>
                <Text style={styles.title}> Create Account</Text>
                <TouchableOpacity>
                    <Ionicons name='headset' size={24} color={"black"}/>
                </TouchableOpacity>
            </View>

            <View style={styles.container}>
                <View style={styles.headerText}>
                    <Text style={styles.welcome}>Get started ✌🏽</Text>
                    <Text style={styles.subText}>Fill out your information to get started</Text>
                </View>
                
                <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setOpenDropdown(true)}
                >
                    <View style={styles.flagContainer}>
                        <Image
                            source={selectedCurrency.Image}
                            style={styles.flag}
                        />
                        <Text>{selectedCurrency.code}</Text>
                    </View>
                    <MaterialIcons
                    name="keyboard-arrow-down"
                    size={30}
                    color='#00a3c4'
                    />
                </TouchableOpacity>

                <TextInput style={styles.input} placeholder="Username"/>
                <TextInput style={styles.input} placeholder="Email Address"/>
                <View style={styles.inputWithIcon}>
                    <View style={{flexDirection:'row', alignContent: 'center', marginHorizontal: 10,}}>
                        <Image
                            source={selectedCurrency.Image}
                            style={{width: 24, height: 16, marginRight: 6, borderRadius: 3}}
                        />
                        <Text>{selectedCurrency.dialCode}</Text>
                    </View>
                    <TextInput
                        placeholder="Phone Number"
                        keyboardType="phone-pad"/>
                </View>
                <View style={styles.passwordContainer}>
                    <TextInput style={{padding:15}} placeholder="Password"secureTextEntry />
                    <TouchableOpacity style={styles.eye} onPress={() => setPasswordVisible(!passwordVisible)}>
                        <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={22} color="#9ca3af" />
                    </TouchableOpacity>
                </View>
                <TextInput style={styles.input} placeholder="Referral Code (optional)"/>

                <Modal visible={openDropdown} transparent animationType="slide">
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Select Fiat Currency</Text>

                        <FlatList
                            data={currencies}
                            keyExtractor={(item) => item.code}
                            renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.option}
                                onPress={() => {
                                    setSelectedCurrency(item);
                                    setOpenDropdown(false);
                                }}
                            >
                                <Text style={styles.optionText}>{item.name}</Text>
                                <View style={styles.flagContainer}>
                                    <Image source={item.Image } style={styles.Image} />
                                    <Text style={styles.currencyText}>{item.code}</Text>
                                </View>
                            </TouchableOpacity>
                        )}
                        />
                        </View>
                    </View>
                </Modal>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 25,
    },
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
    backButton: {
        marginTop: 10,
        marginBottom: 10,
    },
    title:{
        fontSize: 20,
        fontWeight: '600',
    },
    headerText: {
        marginTop: 40,
    },
    welcome: {
        fontSize: 22,
        fontWeight: '700',
        color: '#6b7280',
    },
    subText: {
        fontSize: 15,
        color: '#9ca3af',
        marginTop: 4,
    },
    dropdown: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#F5F9FB',
    borderRadius: 50,
    padding: 5,
    width: 120,
    marginBottom: 15,
    borderWidth:2,
    borderColor: '#f0f2f4ff',
    marginLeft: 190,
    gap: 5,
  },
  flag:{
    width: 25,
    height: 25,
  },
  flagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    // justifyContent: 'flex-end'
  },
  Image: {
    width: 25,
    height: 18,
    borderRadius: 2,
    marginRight: 8,
  },
  currencyText: {
    fontSize: 16,
    color: '#0A2342',
  },
  input: {
    // backgroundColor: '#F5F9FB',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 15,
    color: '#0A2342',
    marginTop: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    // marginTop: 25,
    fontSize: 16,
    color: '#111827',
  },
  eye:{
    paddingHorizontal: 15,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#0A2342',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#0A2342',
  },
  inputWithIcon: {
    // backgroundColor: '#F5F9FB',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 5,
    marginBottom: 15,
    fontSize: 15,
    color: '#0A2342',
    flexDirection: 'row',
    alignItems: 'center'
  },
})