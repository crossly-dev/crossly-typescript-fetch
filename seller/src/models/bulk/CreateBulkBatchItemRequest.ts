import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchItemRequest {
  /**
   * Already uploaded (presign); primary first.
   */
  imageUrls: Array<string>;
  backImageUrl?: string;
  /**
   * A guided /scan capture this item came from.
   */
  scanCaptureId?: string;
  identifyRoute?: CreateBulkBatchItemRequestIdentifyRouteEnum;
  title?: string;
  /**
   * Omit to append at the end.
   */
  position?: number;
}

export enum CreateBulkBatchItemRequestIdentifyRouteEnum {
  Magic = 'magic',
  Market = 'market',
  Auto = 'auto'
}

export function CreateBulkBatchItemRequestFromJSON(json: any): CreateBulkBatchItemRequest {
  return CreateBulkBatchItemRequestFromJSONTyped(json, false);
}

export function CreateBulkBatchItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imageUrls': json['imageUrls'],
    'backImageUrl': !exists(json, 'backImageUrl') ? undefined : json['backImageUrl'],
    'scanCaptureId': !exists(json, 'scanCaptureId') ? undefined : json['scanCaptureId'],
    'identifyRoute': !exists(json, 'identifyRoute') ? undefined : json['identifyRoute'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'position': !exists(json, 'position') ? undefined : json['position'],
  };
}

export function CreateBulkBatchItemRequestToJSON(value?: CreateBulkBatchItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imageUrls': value.imageUrls,
    'backImageUrl': value.backImageUrl,
    'scanCaptureId': value.scanCaptureId,
    'identifyRoute': value.identifyRoute,
    'title': value.title,
    'position': value.position,
  };
}

