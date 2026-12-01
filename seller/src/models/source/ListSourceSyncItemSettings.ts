import { exists, mapValues } from '../../runtime.ts';
export interface ListSourceSyncItemSettings {
  enabled: boolean;
  sourceOwnedFields: Array<string>;
  importNewProducts: boolean;
  onSourceDelete: string;
  autoExportEnabled: boolean;
  autoExportPlatforms: Array<string>;
}

export function ListSourceSyncItemSettingsFromJSON(json: any): ListSourceSyncItemSettings {
  return ListSourceSyncItemSettingsFromJSONTyped(json, false);
}

export function ListSourceSyncItemSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourceSyncItemSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'sourceOwnedFields': json['sourceOwnedFields'],
    'importNewProducts': json['importNewProducts'],
    'onSourceDelete': json['onSourceDelete'],
    'autoExportEnabled': json['autoExportEnabled'],
    'autoExportPlatforms': json['autoExportPlatforms'],
  };
}

export function ListSourceSyncItemSettingsToJSON(value?: ListSourceSyncItemSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'sourceOwnedFields': value.sourceOwnedFields,
    'importNewProducts': value.importNewProducts,
    'onSourceDelete': value.onSourceDelete,
    'autoExportEnabled': value.autoExportEnabled,
    'autoExportPlatforms': value.autoExportPlatforms,
  };
}

