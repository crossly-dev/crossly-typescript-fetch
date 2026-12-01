import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceModerationResponseDataActions {
  id: string;
  action: string;
  scope: string;
  targetUserId?: string | null;
  targetSub?: string | null;
  experienceId?: string | null;
  reason: string;
  displayReason?: string | null;
  rule?: string | null;
  issuerKind: string;
  reportId?: string | null;
  applyToAlts: boolean;
  carriedTo: number;
  expiresAt?: string | null;
  liftedAt?: string | null;
  createdAt: string;
}

export function GetWorldExperienceModerationResponseDataActionsFromJSON(json: any): GetWorldExperienceModerationResponseDataActions {
  return GetWorldExperienceModerationResponseDataActionsFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataActions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'action': json['action'],
    'scope': json['scope'],
    'targetUserId': !exists(json, 'targetUserId') ? undefined : json['targetUserId'],
    'targetSub': !exists(json, 'targetSub') ? undefined : json['targetSub'],
    'experienceId': !exists(json, 'experienceId') ? undefined : json['experienceId'],
    'reason': json['reason'],
    'displayReason': !exists(json, 'displayReason') ? undefined : json['displayReason'],
    'rule': !exists(json, 'rule') ? undefined : json['rule'],
    'issuerKind': json['issuerKind'],
    'reportId': !exists(json, 'reportId') ? undefined : json['reportId'],
    'applyToAlts': json['applyToAlts'],
    'carriedTo': json['carriedTo'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'liftedAt': !exists(json, 'liftedAt') ? undefined : json['liftedAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetWorldExperienceModerationResponseDataActionsToJSON(value?: GetWorldExperienceModerationResponseDataActions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'action': value.action,
    'scope': value.scope,
    'targetUserId': value.targetUserId,
    'targetSub': value.targetSub,
    'experienceId': value.experienceId,
    'reason': value.reason,
    'displayReason': value.displayReason,
    'rule': value.rule,
    'issuerKind': value.issuerKind,
    'reportId': value.reportId,
    'applyToAlts': value.applyToAlts,
    'carriedTo': value.carriedTo,
    'expiresAt': value.expiresAt,
    'liftedAt': value.liftedAt,
    'createdAt': value.createdAt,
  };
}

