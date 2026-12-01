import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3RaribleDraftResponseApproval,
  CreateWeb3RaribleDraftResponseApprovalFromJSON,
  CreateWeb3RaribleDraftResponseApprovalFromJSONTyped,
  CreateWeb3RaribleDraftResponseApprovalToJSON,
} from './CreateWeb3RaribleDraftResponseApproval.ts';
import {
  CreateWeb3RaribleDraftResponseOrder,
  CreateWeb3RaribleDraftResponseOrderFromJSON,
  CreateWeb3RaribleDraftResponseOrderFromJSONTyped,
  CreateWeb3RaribleDraftResponseOrderToJSON,
} from './CreateWeb3RaribleDraftResponseOrder.ts';
import {
  CreateWeb3RaribleDraftResponseTypedData,
  CreateWeb3RaribleDraftResponseTypedDataFromJSON,
  CreateWeb3RaribleDraftResponseTypedDataFromJSONTyped,
  CreateWeb3RaribleDraftResponseTypedDataToJSON,
} from './CreateWeb3RaribleDraftResponseTypedData.ts';

export interface CreateWeb3RaribleDraftResponse {
  order: CreateWeb3RaribleDraftResponseOrder;
  typedData: CreateWeb3RaribleDraftResponseTypedData;
  approval: CreateWeb3RaribleDraftResponseApproval;
}

export function CreateWeb3RaribleDraftResponseFromJSON(json: any): CreateWeb3RaribleDraftResponse {
  return CreateWeb3RaribleDraftResponseFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': CreateWeb3RaribleDraftResponseOrderFromJSON(json['order']),
    'typedData': CreateWeb3RaribleDraftResponseTypedDataFromJSON(json['typedData']),
    'approval': CreateWeb3RaribleDraftResponseApprovalFromJSON(json['approval']),
  };
}

export function CreateWeb3RaribleDraftResponseToJSON(value?: CreateWeb3RaribleDraftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': CreateWeb3RaribleDraftResponseOrderToJSON(value.order),
    'typedData': CreateWeb3RaribleDraftResponseTypedDataToJSON(value.typedData),
    'approval': CreateWeb3RaribleDraftResponseApprovalToJSON(value.approval),
  };
}

