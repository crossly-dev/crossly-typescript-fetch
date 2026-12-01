import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCaseMessageRequest {
  /**
   * The message.
   */
  body: string;
  /**
   * Optional image URLs.
   */
  attachmentUrls?: Array<string>;
}

export function CreateBuyerCaseMessageRequestFromJSON(json: any): CreateBuyerCaseMessageRequest {
  return CreateBuyerCaseMessageRequestFromJSONTyped(json, false);
}

export function CreateBuyerCaseMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCaseMessageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'attachmentUrls': !exists(json, 'attachmentUrls') ? undefined : json['attachmentUrls'],
  };
}

export function CreateBuyerCaseMessageRequestToJSON(value?: CreateBuyerCaseMessageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'attachmentUrls': value.attachmentUrls,
  };
}

