import Adw from 'gi://Adw';
import GObject from 'gi://GObject';
import Gio from 'gi://Gio';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class SolaarExtensionPreferences extends ExtensionPreferences {
  fillPreferencesWindow(window) {
    const settings = this.getSettings();

    const osdRow = new Adw.SwitchRow({
      title: 'Keyboard Brightness OSD',
      subtitle: 'Show the keyboard brightness level when a Logitech keyboard changes its backlight',
    });
    settings.bind('keyboard-brightness-osd', osdRow, 'active', Gio.SettingsBindFlags.DEFAULT);

    const nameRow = new Adw.SwitchRow({
      title: 'Show Keyboard Name',
      subtitle: 'Label the keyboard brightness level with the name of the keyboard',
    });
    settings.bind('show-keyboard-name', nameRow, 'active', Gio.SettingsBindFlags.DEFAULT);
    osdRow.bind_property('active', nameRow, 'visible', GObject.BindingFlags.SYNC_CREATE);

    const group = new Adw.PreferencesGroup();
    group.add(osdRow);
    group.add(nameRow);

    const page = new Adw.PreferencesPage();
    page.add(group);
    window.add(page);
  }
}
