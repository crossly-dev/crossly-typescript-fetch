import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCaseResponseDataMessages {
  id: string;
  /**
   * buyer | seller | ops | system.
   */
  authorRole: string;
  body: string;
  /**
   * message | offer | decision | state_change.
   */
  kind: string;
  createdAt: string;
  attachmentUrls?: Array<string> | null;
}

export function GetBuyerCaseResponseDataMessagesFromJSON(json: any): GetBuyerCaseResponseDataMessages {
  return GetBuyerCaseResponseDataMessagesFromJSONTyped(json, false);
}

export function GetBuyerCaseResponseDataMessagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseDataMessages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'authorRole': json['authorRole'],
    'body': json['body'],
    'kind': json['kind'],
    'createdAt': json['createdAt'],
    'attachmentUrls': !exists(json, 'attachmentUrls') ? undefined : json['attachmentUrls'],
  };
}

export function GetBuyerCaseResponseDataMessagesToJSON(value?: GetBuyerCaseResponseDataMessages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'authorRole': value.authorRole,
    'body': value.body,
    'kind': value.kind,
    'createdAt': value.createdAt,
    'attachmentUrls': value.attachmentUrls,
  };
}

