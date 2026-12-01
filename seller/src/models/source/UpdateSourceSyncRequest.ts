import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSourceSyncRequestSourceOwnedFieldsItem,
  UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSON,
  UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSONTyped,
  UpdateSourceSyncRequestSourceOwnedFieldsItemToJSON,
} from './UpdateSourceSyncRequestSourceOwnedFieldsItem.ts';

export interface UpdateSourceSyncRequest {
  enabled?: boolean;
  sourceOwnedFields?: Array<UpdateSourceSyncRequestSourceOwnedFieldsItem>;
  importNewProducts?: boolean;
  onSourceDelete?: UpdateSourceSyncRequestOnSourceDeleteEnum;
  autoExportEnabled?: boolean;
  autoExportPlatforms?: Array<string>;
}

export enum UpdateSourceSyncRequestOnSourceDeleteEnum {
  DelistEverywhere = 'delist_everywhere',
  SourceOnly = 'source_only'
}

export function UpdateSourceSyncRequestFromJSON(json: any): UpdateSourceSyncRequest {
  return UpdateSourceSyncRequestFromJSONTyped(json, false);
}

export function UpdateSourceSyncRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSourceSyncRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'sourceOwnedFields': !exists(json, 'sourceOwnedFields') ? undefined : ((json['sourceOwnedFields'] as Array<any>).map(UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSON)),
    'importNewProducts': !exists(json, 'importNewProducts') ? undefined : json['importNewProducts'],
    'onSourceDelete': !exists(json, 'onSourceDelete') ? undefined : json['onSourceDelete'],
    'autoExportEnabled': !exists(json, 'autoExportEnabled') ? undefined : json['autoExportEnabled'],
    'autoExportPlatforms': !exists(json, 'autoExportPlatforms') ? undefined : json['autoExportPlatforms'],
  };
}

export function UpdateSourceSyncRequestToJSON(value?: UpdateSourceSyncRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'sourceOwnedFields': value.sourceOwnedFields === undefined ? undefined : ((value.sourceOwnedFields as Array<any>).map(UpdateSourceSyncRequestSourceOwnedFieldsItemToJSON)),
    'importNewProducts': value.importNewProducts,
    'onSourceDelete': value.onSourceDelete,
    'autoExportEnabled': value.autoExportEnabled,
    'autoExportPlatforms': value.autoExportPlatforms,
  };
}

