import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionTurnResponseAction,
  CreateBuyerAgentSessionTurnResponseActionFromJSON,
  CreateBuyerAgentSessionTurnResponseActionFromJSONTyped,
  CreateBuyerAgentSessionTurnResponseActionToJSON,
} from './CreateBuyerAgentSessionTurnResponseAction.ts';
import {
  CreateBuyerAgentSessionTurnResponseBrief,
  CreateBuyerAgentSessionTurnResponseBriefFromJSON,
  CreateBuyerAgentSessionTurnResponseBriefFromJSONTyped,
  CreateBuyerAgentSessionTurnResponseBriefToJSON,
} from './CreateBuyerAgentSessionTurnResponseBrief.ts';
import {
  CreateBuyerAgentSessionTurnResponseOptions,
  CreateBuyerAgentSessionTurnResponseOptionsFromJSON,
  CreateBuyerAgentSessionTurnResponseOptionsFromJSONTyped,
  CreateBuyerAgentSessionTurnResponseOptionsToJSON,
} from './CreateBuyerAgentSessionTurnResponseOptions.ts';

export interface CreateBuyerAgentSessionTurnResponse {
  reply: string;
  options: Array<CreateBuyerAgentSessionTurnResponseOptions>;
  action?: CreateBuyerAgentSessionTurnResponseAction | null;
  brief?: CreateBuyerAgentSessionTurnResponseBrief | null;
  summary: string;
}

export function CreateBuyerAgentSessionTurnResponseFromJSON(json: any): CreateBuyerAgentSessionTurnResponse {
  return CreateBuyerAgentSessionTurnResponseFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionTurnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reply': json['reply'],
    'options': ((json['options'] as Array<any>).map(CreateBuyerAgentSessionTurnResponseOptionsFromJSON)),
    'action': !exists(json, 'action') ? undefined : CreateBuyerAgentSessionTurnResponseActionFromJSON(json['action']),
    'brief': !exists(json, 'brief') ? undefined : CreateBuyerAgentSessionTurnResponseBriefFromJSON(json['brief']),
    'summary': json['summary'],
  };
}

export function CreateBuyerAgentSessionTurnResponseToJSON(value?: CreateBuyerAgentSessionTurnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reply': value.reply,
    'options': ((value.options as Array<any>).map(CreateBuyerAgentSessionTurnResponseOptionsToJSON)),
    'action': CreateBuyerAgentSessionTurnResponseActionToJSON(value.action),
    'brief': CreateBuyerAgentSessionTurnResponseBriefToJSON(value.brief),
    'summary': value.summary,
  };
}

