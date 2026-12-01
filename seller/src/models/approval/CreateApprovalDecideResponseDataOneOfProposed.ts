import { exists, mapValues } from '../../runtime.ts';
export interface CreateApprovalDecideResponseDataOneOfProposed {
  /**
   * One plain line: "$18.00 → $16.50 on ebay", "Delist on depop · Mark sold".
   */
  summary: string;
  fromCents?: number | null;
  toCents?: number | null;
}

export function CreateApprovalDecideResponseDataOneOfProposedFromJSON(json: any): CreateApprovalDecideResponseDataOneOfProposed {
  return CreateApprovalDecideResponseDataOneOfProposedFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseDataOneOfProposedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOfProposed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': json['summary'],
    'fromCents': !exists(json, 'fromCents') ? undefined : json['fromCents'],
    'toCents': !exists(json, 'toCents') ? undefined : json['toCents'],
  };
}

export function CreateApprovalDecideResponseDataOneOfProposedToJSON(value?: CreateApprovalDecideResponseDataOneOfProposed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': value.summary,
    'fromCents': value.fromCents,
    'toCents': value.toCents,
  };
}

