import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldStaffApplicantsItemApplicant,
  ListWorldStaffApplicantsItemApplicantFromJSON,
  ListWorldStaffApplicantsItemApplicantFromJSONTyped,
  ListWorldStaffApplicantsItemApplicantToJSON,
} from './ListWorldStaffApplicantsItemApplicant.ts';
import {
  ListWorldStaffApplicantsItemPosting,
  ListWorldStaffApplicantsItemPostingFromJSON,
  ListWorldStaffApplicantsItemPostingFromJSONTyped,
  ListWorldStaffApplicantsItemPostingToJSON,
} from './ListWorldStaffApplicantsItemPosting.ts';

export interface ListWorldStaffApplicantsItem {
  id: string;
  status: string;
  note?: string | null;
  appliedAt: string;
  decidedVia?: string | null;
  posting: ListWorldStaffApplicantsItemPosting;
  applicant: ListWorldStaffApplicantsItemApplicant;
}

export function ListWorldStaffApplicantsItemFromJSON(json: any): ListWorldStaffApplicantsItem {
  return ListWorldStaffApplicantsItemFromJSONTyped(json, false);
}

export function ListWorldStaffApplicantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffApplicantsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'appliedAt': json['appliedAt'],
    'decidedVia': !exists(json, 'decidedVia') ? undefined : json['decidedVia'],
    'posting': ListWorldStaffApplicantsItemPostingFromJSON(json['posting']),
    'applicant': ListWorldStaffApplicantsItemApplicantFromJSON(json['applicant']),
  };
}

export function ListWorldStaffApplicantsItemToJSON(value?: ListWorldStaffApplicantsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'note': value.note,
    'appliedAt': value.appliedAt,
    'decidedVia': value.decidedVia,
    'posting': ListWorldStaffApplicantsItemPostingToJSON(value.posting),
    'applicant': ListWorldStaffApplicantsItemApplicantToJSON(value.applicant),
  };
}

