import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceModerationReportsItemContextChat,
  ListWorldExperienceModerationReportsItemContextChatFromJSON,
  ListWorldExperienceModerationReportsItemContextChatFromJSONTyped,
  ListWorldExperienceModerationReportsItemContextChatToJSON,
} from './ListWorldExperienceModerationReportsItemContextChat.ts';
import {
  ListWorldExperienceModerationReportsItemContextLine,
  ListWorldExperienceModerationReportsItemContextLineFromJSON,
  ListWorldExperienceModerationReportsItemContextLineFromJSONTyped,
  ListWorldExperienceModerationReportsItemContextLineToJSON,
} from './ListWorldExperienceModerationReportsItemContextLine.ts';

export interface ListWorldExperienceModerationReportsItemContext {
  /**
   * The server's chat lines in the 2 minutes before the report, from the api's own log.
   */
  chat?: Array<ListWorldExperienceModerationReportsItemContextChat> | null;
  nearbyInstanceIds?: Array<number> | null;
  clientTime?: number | null;
  position?: Array<number> | null;
  /**
   * Chat line ids the reporter selected.
   */
  chatLineIds?: Array<string> | null;
  /**
   * Players on the server when the report was made.
   */
  occupants?: number | null;
  serverStatus?: string | null;
  line?: ListWorldExperienceModerationReportsItemContextLine | null;
}

export function ListWorldExperienceModerationReportsItemContextFromJSON(json: any): ListWorldExperienceModerationReportsItemContext {
  return ListWorldExperienceModerationReportsItemContextFromJSONTyped(json, false);
}

export function ListWorldExperienceModerationReportsItemContextFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceModerationReportsItemContext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chat': !exists(json, 'chat') ? undefined : (json['chat'] === null ? null : (json['chat'] as Array<any>).map(ListWorldExperienceModerationReportsItemContextChatFromJSON)),
    'nearbyInstanceIds': !exists(json, 'nearbyInstanceIds') ? undefined : json['nearbyInstanceIds'],
    'clientTime': !exists(json, 'clientTime') ? undefined : json['clientTime'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'chatLineIds': !exists(json, 'chatLineIds') ? undefined : json['chatLineIds'],
    'occupants': !exists(json, 'occupants') ? undefined : json['occupants'],
    'serverStatus': !exists(json, 'serverStatus') ? undefined : json['serverStatus'],
    'line': !exists(json, 'line') ? undefined : ListWorldExperienceModerationReportsItemContextLineFromJSON(json['line']),
  };
}

export function ListWorldExperienceModerationReportsItemContextToJSON(value?: ListWorldExperienceModerationReportsItemContext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chat': value.chat === undefined ? undefined : (value.chat === null ? null : (value.chat as Array<any>).map(ListWorldExperienceModerationReportsItemContextChatToJSON)),
    'nearbyInstanceIds': value.nearbyInstanceIds,
    'clientTime': value.clientTime,
    'position': value.position,
    'chatLineIds': value.chatLineIds,
    'occupants': value.occupants,
    'serverStatus': value.serverStatus,
    'line': ListWorldExperienceModerationReportsItemContextLineToJSON(value.line),
  };
}

