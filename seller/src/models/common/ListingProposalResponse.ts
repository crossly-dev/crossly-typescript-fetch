import { exists, mapValues } from '../../runtime.ts';
import {
  ListingProposalResponseData,
  ListingProposalResponseDataFromJSON,
  ListingProposalResponseDataFromJSONTyped,
  ListingProposalResponseDataToJSON,
} from './ListingProposalResponseData.ts';

export interface ListingProposalResponse {
  data: ListingProposalResponseData;
}

export function ListingProposalResponseFromJSON(json: any): ListingProposalResponse {
  return ListingProposalResponseFromJSONTyped(json, false);
}

export function ListingProposalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingProposalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListingProposalResponseDataFromJSON(json['data']),
  };
}

export function ListingProposalResponseToJSON(value?: ListingProposalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListingProposalResponseDataToJSON(value.data),
  };
}

