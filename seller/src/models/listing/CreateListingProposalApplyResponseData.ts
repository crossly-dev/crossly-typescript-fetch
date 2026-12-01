import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingProposalApplyResponseDataProposal,
  CreateListingProposalApplyResponseDataProposalFromJSON,
  CreateListingProposalApplyResponseDataProposalFromJSONTyped,
  CreateListingProposalApplyResponseDataProposalToJSON,
} from './CreateListingProposalApplyResponseDataProposal.ts';

export interface CreateListingProposalApplyResponseData {
  proposal: CreateListingProposalApplyResponseDataProposal;
  applied: number;
  blocked: number;
  failed: number;
  /**
   * One change set for the whole approval (Undo), or null when nothing was written.
   */
  changeSetId?: string | null;
}

export function CreateListingProposalApplyResponseDataFromJSON(json: any): CreateListingProposalApplyResponseData {
  return CreateListingProposalApplyResponseDataFromJSONTyped(json, false);
}

export function CreateListingProposalApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proposal': CreateListingProposalApplyResponseDataProposalFromJSON(json['proposal']),
    'applied': json['applied'],
    'blocked': json['blocked'],
    'failed': json['failed'],
    'changeSetId': !exists(json, 'changeSetId') ? undefined : json['changeSetId'],
  };
}

export function CreateListingProposalApplyResponseDataToJSON(value?: CreateListingProposalApplyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proposal': CreateListingProposalApplyResponseDataProposalToJSON(value.proposal),
    'applied': value.applied,
    'blocked': value.blocked,
    'failed': value.failed,
    'changeSetId': value.changeSetId,
  };
}

