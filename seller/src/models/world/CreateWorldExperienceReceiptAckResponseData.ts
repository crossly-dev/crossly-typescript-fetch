import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceReceiptAckResponseData {
  receiptId: string;
  state: string;
  /**
   * This call moved it to granted.
   */
  changed: boolean;
  /**
   * It was already granted: the caller must not grant again.
   */
  duplicate: boolean;
}

export function CreateWorldExperienceReceiptAckResponseDataFromJSON(json: any): CreateWorldExperienceReceiptAckResponseData {
  return CreateWorldExperienceReceiptAckResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceReceiptAckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReceiptAckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receiptId': json['receiptId'],
    'state': json['state'],
    'changed': json['changed'],
    'duplicate': json['duplicate'],
  };
}

export function CreateWorldExperienceReceiptAckResponseDataToJSON(value?: CreateWorldExperienceReceiptAckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receiptId': value.receiptId,
    'state': value.state,
    'changed': value.changed,
    'duplicate': value.duplicate,
  };
}

