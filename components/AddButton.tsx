import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
 
const AddButton = ({onPress}) => {
 return (
            <TouchableOpacity style={style.button} onPress={onPress}>
                <Text style={style.text}>Claro</Text>
            </TouchableOpacity>
 );
}
 
const style = StyleSheet.create({
    button: {
        width: 65,
        height: 65,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ff5500ff"
    },
    text:{
        color: "#ffffffff",
        fontSize: 25,
    }
});
 
export default AddButton;