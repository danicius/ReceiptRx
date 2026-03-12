import {NativeTabs, Icon, Label ,Badge} from "expo-router/unstable-native-tabs";
// This is the layout for the tab navigator. You can add shared components here, like a navigation bar or a tab bar. Read more here: https://expo.github.io/router/docs/routing/restoring-and-preserving-state#layout-routes

export default function TabLayout() {
  return (
    <NativeTabs>
        //
    <NativeTabs.Trigger name = "index">
    <Icon sf={"house.fill"} drawable="ic_menu_mylocation"/>
      <Label>Home</Label>
    </NativeTabs.Trigger>

    <NativeTabs.Trigger name = "alarm">
      <Icon sf={"alarm"} />
      <Label>Alarm</Label>
      <Badge>3</Badge>
    </NativeTabs.Trigger>

    <NativeTabs.Trigger name = "settings">
      <Icon sf={"gear"} drawable="ic_menu_manage"/>
      <Label>Settings</Label>
    </NativeTabs.Trigger>

    </NativeTabs>
  );
}