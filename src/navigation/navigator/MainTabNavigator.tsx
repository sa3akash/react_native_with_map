import { Routes } from "@navigation/Routes";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "@screens/Home";
import ProfileScreen from "@screens/Profile";
import React from "react";


export type RootTabParamList = {
    [Routes.HOME]: undefined;
    // [Routes.DETAILS]: { itemId: number; otherParam?: string };

    [Routes.PROFILE]: undefined;
    // [Routes.SETTINGS]: undefined;
    // [Routes.ABOUT]: undefined;
    // [Routes.LOGIN]: undefined;
    // [Routes.REGISTER]: undefined;
    // [Routes.DASHBOARD]: undefined;
    // [Routes.NOTIFICATIONS]: undefined;
    // [Routes.MESSAGES]: undefined;
    // [Routes.SEARCH]: { query: string } | undefined;
};


const Tab = createBottomTabNavigator<RootTabParamList>();


export const MainTabNavigator:React.FC = () => {
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false
        }}> 

            <Tab.Screen name={Routes.HOME} component={HomeScreen} options={{title: "Home"}} />
            <Tab.Screen name={Routes.PROFILE} component={ProfileScreen} options={{title:"Profile"}} />
            {/* <Tab.Screen name={Routes.SETTINGS} component={SettingsScreen} />
            <Tab.Screen name={Routes.DASHBOARD} component={DashboardScreen} /> */}
        </Tab.Navigator>
    );
}

