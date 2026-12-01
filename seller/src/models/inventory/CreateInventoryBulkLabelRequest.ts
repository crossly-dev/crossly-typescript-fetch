import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryBulkLabelRequest {
  ids: Array<string>;
  addLabels?: Array<string>;
  removeLabels?: Array<string>;
}

export function CreateInventoryBulkLabelRequestFromJSON(json: any): CreateInventoryBulkLabelRequest {
  return CreateInventoryBulkLabelRequestFromJSONTyped(json, false);
}

export function CreateInventoryBulkLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
    'addLabels': !exists(json, 'addLabels') ? undefined : json['addLabels'],
    'removeLabels': !exists(json, 'removeLabels') ? undefined : json['removeLabels'],
  };
}

export function CreateInventoryBulkLabelRequestToJSON(value?: CreateInventoryBulkLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
    'addLabels': value.addLabels,
    'removeLabels': value.removeLabels,
  };
}

