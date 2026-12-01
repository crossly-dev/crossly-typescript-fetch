import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAttendantTestChatResponseDataReply {
  act: CreateWorldAttendantTestChatResponseDataReplyActEnum;
  line: string;
  itemId?: string | null;
  /**
   * An offer: the quoted price, never below the allowed floor.
   */
  quoteCents?: number | null;
  /**
   * A hold: minutes, capped at the allowed hold.
   */
  holdMinutes?: number | null;
  /**
   * Hand off to a human (the seller is notified).
   */
  handoff?: boolean | null;
  /**
   * What the usage log records.
   */
  logged: CreateWorldAttendantTestChatResponseDataReplyLoggedEnum;
}

export enum CreateWorldAttendantTestChatResponseDataReplyActEnum {
  Offer = 'offer',
  Point = 'point',
  Idle = 'idle',
  Say = 'say',
  Approach = 'approach'
}/**
*/
export enum CreateWorldAttendantTestChatResponseDataReplyLoggedEnum {
  Offer = 'offer',
  Answer = 'answer',
  Idle = 'idle',
  Handoff = 'handoff',
  Hold = 'hold'
}

export function CreateWorldAttendantTestChatResponseDataReplyFromJSON(json: any): CreateWorldAttendantTestChatResponseDataReply {
  return CreateWorldAttendantTestChatResponseDataReplyFromJSONTyped(json, false);
}

export function CreateWorldAttendantTestChatResponseDataReplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponseDataReply {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'act': json['act'],
    'line': json['line'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'quoteCents': !exists(json, 'quoteCents') ? undefined : json['quoteCents'],
    'holdMinutes': !exists(json, 'holdMinutes') ? undefined : json['holdMinutes'],
    'handoff': !exists(json, 'handoff') ? undefined : json['handoff'],
    'logged': json['logged'],
  };
}

export function CreateWorldAttendantTestChatResponseDataReplyToJSON(value?: CreateWorldAttendantTestChatResponseDataReply | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'act': value.act,
    'line': value.line,
    'itemId': value.itemId,
    'quoteCents': value.quoteCents,
    'holdMinutes': value.holdMinutes,
    'handoff': value.handoff,
    'logged': value.logged,
  };
}

