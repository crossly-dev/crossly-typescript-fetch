import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchIdentifyRequest {
  /**
   * Omit = the batch's route. Given = also stored as the batch's route when itemIds is omitted.
   */
  route?: CreateBulkBatchIdentifyRequestRouteEnum;
  /**
   * Omit = every item not yet identified.
   */
  itemIds?: Array<string>;
  magicMode?: CreateBulkBatchIdentifyRequestMagicModeEnum;
}

export enum CreateBulkBatchIdentifyRequestRouteEnum {
  Magic = 'magic',
  Market = 'market',
  Auto = 'auto'
}/**
*/
export enum CreateBulkBatchIdentifyRequestMagicModeEnum {
  Off = 'off',
  Auto = 'auto',
  ReviewAll = 'review_all'
}

export function CreateBulkBatchIdentifyRequestFromJSON(json: any): CreateBulkBatchIdentifyRequest {
  return CreateBulkBatchIdentifyRequestFromJSONTyped(json, false);
}

export function CreateBulkBatchIdentifyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchIdentifyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'route': !exists(json, 'route') ? undefined : json['route'],
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
    'magicMode': !exists(json, 'magicMode') ? undefined : json['magicMode'],
  };
}

export function CreateBulkBatchIdentifyRequestToJSON(value?: CreateBulkBatchIdentifyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'route': value.route,
    'itemIds': value.itemIds,
    'magicMode': value.magicMode,
  };
}

