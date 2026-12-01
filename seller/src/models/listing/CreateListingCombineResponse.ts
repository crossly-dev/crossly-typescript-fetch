import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCombineResponse {
  keepListingId: string;
  /**
   * Listings archived into the keeper.
   */
  mergedListingIds: Array<string>;
  /**
   * Stock on the keeper's item after summing.
   */
  newQuantityAvailable: number;
  /**
   * Units moved off the merged items.
   */
  unitsMoved: number;
  /**
   * Delist jobs dispatched for the merged listings' live platforms.
   */
  delistJobsDispatched: number;
}

export function CreateListingCombineResponseFromJSON(json: any): CreateListingCombineResponse {
  return CreateListingCombineResponseFromJSONTyped(json, false);
}

export function CreateListingCombineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCombineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keepListingId': json['keepListingId'],
    'mergedListingIds': json['mergedListingIds'],
    'newQuantityAvailable': json['newQuantityAvailable'],
    'unitsMoved': json['unitsMoved'],
    'delistJobsDispatched': json['delistJobsDispatched'],
  };
}

export function CreateListingCombineResponseToJSON(value?: CreateListingCombineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keepListingId': value.keepListingId,
    'mergedListingIds': value.mergedListingIds,
    'newQuantityAvailable': value.newQuantityAvailable,
    'unitsMoved': value.unitsMoved,
    'delistJobsDispatched': value.delistJobsDispatched,
  };
}

