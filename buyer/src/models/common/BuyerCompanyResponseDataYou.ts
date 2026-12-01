import { exists, mapValues } from '../../runtime.ts';
export interface BuyerCompanyResponseDataYou {
  memberId: string;
  role: BuyerCompanyResponseDataYouRoleEnum;
  approvalLimitCents?: number | null;
}

export enum BuyerCompanyResponseDataYouRoleEnum {
  Buyer = 'buyer',
  Owner = 'owner',
  Viewer = 'viewer',
  AccountsPayable = 'accounts_payable'
}

export function BuyerCompanyResponseDataYouFromJSON(json: any): BuyerCompanyResponseDataYou {
  return BuyerCompanyResponseDataYouFromJSONTyped(json, false);
}

export function BuyerCompanyResponseDataYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponseDataYou {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'memberId': json['memberId'],
    'role': json['role'],
    'approvalLimitCents': !exists(json, 'approvalLimitCents') ? undefined : json['approvalLimitCents'],
  };
}

export function BuyerCompanyResponseDataYouToJSON(value?: BuyerCompanyResponseDataYou | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'memberId': value.memberId,
    'role': value.role,
    'approvalLimitCents': value.approvalLimitCents,
  };
}

