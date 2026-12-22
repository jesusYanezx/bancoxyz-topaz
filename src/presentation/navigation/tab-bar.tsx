import type { BottomTabNavigationOptions } from 'expo-router/js-tabs';

import { colors, typography } from '@/core/constants/theme';
import { TabBarIcon } from '@/presentation/components/navigation/TabBarIcon';
import type { TabBarIconName } from '@/presentation/components/navigation/TabBarIcon/props';

export type TabRouteName = 'index' | 'transfer' | 'transfer-history';

interface TabDefinition {
  name: TabRouteName;
  title: string;
  icon: TabBarIconName;
}

export const TABS: readonly TabDefinition[] = [
  { name: 'index', title: 'Inicio', icon: 'home-outline' },
  { name: 'transfer', title: 'Transferir', icon: 'swap-horizontal' },
  { name: 'transfer-history', title: 'Historial', icon: 'menu-outline' },
];

export const tabBarScreenOptions: BottomTabNavigationOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.primary,
  tabBarInactiveTintColor: colors.textTertiary,
  tabBarLabelStyle: typography.tabLabel,
  tabBarStyle: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    elevation: 0,
    shadowOpacity: 0,
  },
  sceneStyle: {
    backgroundColor: colors.background,
  },
};

export const getTabOptions = ({ title, icon }: TabDefinition): BottomTabNavigationOptions => ({
  title,
  tabBarAccessibilityLabel: title,
  tabBarIcon: ({ color }) => (
    <TabBarIcon name={icon} color={typeof color === 'string' ? color : colors.textTertiary} />
  ),
});
