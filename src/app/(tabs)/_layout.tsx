import { AppIcon } from '@/components/AppIcon/AppIcon';
import { Tabs } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TabLabelProps = {
  focused: boolean;
}

function makeTabLabel(title: string) {
  return function TabLabel({ focused }: TabLabelProps) {
    return focused
      ? <View style={{ paddingRight: 10 }}><Text style={styles.tabBarLabel}>{title}</Text></View>
      : null
  }
}

export default function _layout() {
  return (
    <Tabs screenOptions={{
      tabBarLabelPosition: 'beside-icon',
      tabBarShowLabel: true,
      tabBarActiveTintColor: '#151312',
      tabBarInactiveTintColor: '#A8B5DB',
      tabBarActiveBackgroundColor: 'transparent',
      sceneStyle: {
        backgroundColor: '#030014',
      },
      tabBarButton: (props) => (
        <Pressable
          {...props}
          ref={undefined}
          style={[
            props.style,
            styles.tabBarButton,
            props['aria-selected'] && styles.tabBarButtonActive
          ]}
        />
      ),
      tabBarItemStyle: {
        flex: 1,
        borderRadius: 60,
        overflow: 'hidden',
      },
      tabBarStyle: {
        position: 'absolute',
        marginHorizontal: 20,
        bottom: 20,
        height: 55,
        paddingBottom: 0,
        borderRadius: 70,
        backgroundColor: '#0F0D23',
        overflow: 'hidden',
        borderTopWidth: 0,
      },
      tabBarLabelStyle: {
        fontSize: 14
      }
    }}>
      <Tabs.Screen name='index' options={{
        title: 'HomeHomeHome',
        headerShown: false,
        tabBarAccessibilityLabel: 'Home',
        tabBarLabel: makeTabLabel('Home'),
        tabBarIcon: ({ color }) => <AppIcon name='home' color={color} size={20} />
      }} />
      <Tabs.Screen name='search' options={{
        title: 'Search',
        headerShown: false,
        tabBarAccessibilityLabel: 'Search',
        tabBarLabel: makeTabLabel('Search'),
        tabBarIcon: ({ color }) => <AppIcon name='search' color={color} size={20} />
      }} />
      <Tabs.Screen name='saved' options={{
        title: 'Saved',
        headerShown: false,
        tabBarAccessibilityLabel: 'Saved',
        tabBarLabel: makeTabLabel('Saved'),
        tabBarIcon: ({ color }) => <AppIcon name='saved' color={color} size={20} />
      }} />
      <Tabs.Screen name='profile' options={{
        title: 'Profile',
        headerShown: false,
        tabBarAccessibilityLabel: 'Profile',
        tabBarLabel: makeTabLabel('Profile'),
        tabBarIcon: ({ color }) => <AppIcon name='profile' color={color} size={20} />
      }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBarButton: {
    backgroundColor: 'transparent',
    borderRadius: 60,
    overflow: 'hidden'
  },
  tabBarButtonActive: {
    backgroundImage: 'linear-gradient(90deg, #AB8BFF, #D6C7FF)'
  },
  tabBarLabel: {
    color: '#151312',
    fontSize: 14,
    marginLeft: 5,
    fontWeight: '600'
  }
})
