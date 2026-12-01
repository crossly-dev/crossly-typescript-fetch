import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryCsvExportRequest {
  itemIds?: Array<string>;
}

export function CreateInventoryCsvExportRequestFromJSON(json: any): CreateInventoryCsvExportRequest {
  return CreateInventoryCsvExportRequestFromJSONTyped(json, false);
}

export function CreateInventoryCsvExportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvExportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
  };
}

export function CreateInventoryCsvExportRequestToJSON(value?: CreateInventoryCsvExportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemIds': value.itemIds,
  };
}

