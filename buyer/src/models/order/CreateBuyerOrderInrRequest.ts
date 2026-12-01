import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOrderInrRequest {
  /**
   * What happened, for the seller.
   */
  body: string;
  /**
   * Optional evidence image URLs.
   */
  photoUrls?: Array<string>;
}

export function CreateBuyerOrderInrRequestFromJSON(json: any): CreateBuyerOrderInrRequest {
  return CreateBuyerOrderInrRequestFromJSONTyped(json, false);
}

export function CreateBuyerOrderInrRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderInrRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'photoUrls': !exists(json, 'photoUrls') ? undefined : json['photoUrls'],
  };
}

export function CreateBuyerOrderInrRequestToJSON(value?: CreateBuyerOrderInrRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'photoUrls': value.photoUrls,
  };
}

