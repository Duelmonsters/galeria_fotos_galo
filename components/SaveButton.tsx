import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
 
const SaveButton = ({onPress}) => {
 return (
            <TouchableOpacity style={style.button} onPress={onPress}>
                <Text style={style.text}>oi</Text>
            </TouchableOpacity>
 );
}
 
const style = StyleSheet.create({
    button: {
        width: 100,
        height: 50,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#48ff00ff"
    },
    text:{
        color: "#ffffffff",
        fontSize: 20,
    }
});
 
export default SaveButton;