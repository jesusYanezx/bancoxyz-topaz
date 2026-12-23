import type { BottomTabNavigationOptions } from 'expo-router/js-tabs';

import { colors, typography } from '@/core/constants/theme';
import { t } from '@/core/i18n';
import { TabBarIcon } from '@/presentation/components/navigation/TabBarIcon';
import type { TabBarIconName } from '@/presentation/components/navigation/TabBarIcon/props';

export type TabRouteName = 'index' | 'transfer' | 'transfer-history';

interface TabDefinition {
  name: TabRouteName;
  titleKey: 'tabs.home' | 'tabs.transfer' | 'tabs.history';
  icon: TabBarIconName;
}

export const TABS: readonly TabDefinition[] = [
  { name: 'index', titleKey: 'tabs.home', icon: 'home-outline' },
  { name: 'transfer', titleKey: 'tabs.transfer', icon: 'swap-horizontal' },
  { name: 'transfer-history', titleKey: 'tabs.history', icon: 'menu-outline' },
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

export const getTabOptions = ({ titleKey, icon }: TabDefinition): BottomTabNavigationOptions => ({
  title: t(titleKey),
  tabBarAccessibilityLabel: t(titleKey),
  tabBarIcon: ({ color }) => (
    <TabBarIcon name={icon} color={typeof color === 'string' ? color : colors.textTertiary} />
  ),
});
