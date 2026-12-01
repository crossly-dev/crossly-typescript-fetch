import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingProposalApplyResponseData,
  CreateListingProposalApplyResponseDataFromJSON,
  CreateListingProposalApplyResponseDataFromJSONTyped,
  CreateListingProposalApplyResponseDataToJSON,
} from './CreateListingProposalApplyResponseData.ts';

export interface CreateListingProposalApplyResponse {
  data: CreateListingProposalApplyResponseData;
}

export function CreateListingProposalApplyResponseFromJSON(json: any): CreateListingProposalApplyResponse {
  return CreateListingProposalApplyResponseFromJSONTyped(json, false);
}

export function CreateListingProposalApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingProposalApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateListingProposalApplyResponseToJSON(value?: CreateListingProposalApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingProposalApplyResponseDataToJSON(value.data),
  };
}

