import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainTabNavigator } from "@navigation/navigator/MainTabNavigator";



const Stack = createNativeStackNavigator()


const AppStackNavigator:React.FC = () => {
  return (
    <Stack.Navigator>   
        <Stack.Screen name='main' component={MainTabNavigator} options={{headerShown:false}}/>
    </Stack.Navigator>      

    )
}

export default AppStackNavigator