import React from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
 
interface DeleteType{
    onPress: () => {}
}

const DeleteButton = ({{onPress} : DeleteType}) => {
 return (
            <TouchableOpacity style={style.button} onPress={onPress}>
                <Text style={style.text}>Remover</Text>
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
        backgroundColor: "#ff0000ff"
    },
    text:{
        color: "#ffffffff",
        fontSize: 20,
    }
});
 
export default DeleteButton;