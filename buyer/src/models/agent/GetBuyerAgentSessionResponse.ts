import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionResponseBrief,
  CreateBuyerAgentSessionResponseBriefFromJSON,
  CreateBuyerAgentSessionResponseBriefFromJSONTyped,
  CreateBuyerAgentSessionResponseBriefToJSON,
} from './CreateBuyerAgentSessionResponseBrief.ts';
import {
  GetBuyerAgentSessionResponseTurns,
  GetBuyerAgentSessionResponseTurnsFromJSON,
  GetBuyerAgentSessionResponseTurnsFromJSONTyped,
  GetBuyerAgentSessionResponseTurnsToJSON,
} from './GetBuyerAgentSessionResponseTurns.ts';

export interface GetBuyerAgentSessionResponse {
  id: string;
  title?: string | null;
  brief: CreateBuyerAgentSessionResponseBrief;
  summary: string;
  turnCount: number;
  turns: Array<GetBuyerAgentSessionResponseTurns>;
}

export function GetBuyerAgentSessionResponseFromJSON(json: any): GetBuyerAgentSessionResponse {
  return GetBuyerAgentSessionResponseFromJSONTyped(json, false);
}

export function GetBuyerAgentSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAgentSessionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'brief': CreateBuyerAgentSessionResponseBriefFromJSON(json['brief']),
    'summary': json['summary'],
    'turnCount': json['turnCount'],
    'turns': ((json['turns'] as Array<any>).map(GetBuyerAgentSessionResponseTurnsFromJSON)),
  };
}

export function GetBuyerAgentSessionResponseToJSON(value?: GetBuyerAgentSessionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'brief': CreateBuyerAgentSessionResponseBriefToJSON(value.brief),
    'summary': value.summary,
    'turnCount': value.turnCount,
    'turns': ((value.turns as Array<any>).map(GetBuyerAgentSessionResponseTurnsToJSON)),
  };
}

