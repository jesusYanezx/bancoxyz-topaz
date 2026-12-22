import { Tabs } from 'expo-router/js-tabs';

import { getTabOptions, TABS, tabBarScreenOptions } from '@/presentation/navigation/tab-bar';

export default function TabsLayout() {
  return (
    <Tabs backBehavior="firstRoute" screenOptions={tabBarScreenOptions}>
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={getTabOptions(tab)} />
      ))}
    </Tabs>
  );
}
