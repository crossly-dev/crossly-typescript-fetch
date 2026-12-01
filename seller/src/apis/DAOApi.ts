import * as runtime from '../runtime.ts';
import {
  CreateDaoProposalFinaliseResponse,
  CreateDaoProposalFinaliseResponseFromJSON,
  CreateDaoProposalFinaliseResponseToJSON,
  CreateDaoProposalOpenRequest,
  CreateDaoProposalOpenRequestFromJSON,
  CreateDaoProposalOpenRequestToJSON,
  CreateDaoProposalOpenResponse,
  CreateDaoProposalOpenResponseFromJSON,
  CreateDaoProposalOpenResponseToJSON,
  CreateDaoProposalRequest,
  CreateDaoProposalRequestFromJSON,
  CreateDaoProposalRequestToJSON,
  CreateDaoProposalResponse,
  CreateDaoProposalResponseFromJSON,
  CreateDaoProposalResponseToJSON,
  CreateDaoProposalVetoRequest,
  CreateDaoProposalVetoRequestFromJSON,
  CreateDaoProposalVetoRequestToJSON,
  CreateDaoProposalVetoResponse,
  CreateDaoProposalVetoResponseFromJSON,
  CreateDaoProposalVetoResponseToJSON,
  CreateDaoProposalVoteRequest,
  CreateDaoProposalVoteRequestFromJSON,
  CreateDaoProposalVoteRequestToJSON,
  CreateDaoProposalVoteResponse,
  CreateDaoProposalVoteResponseFromJSON,
  CreateDaoProposalVoteResponseToJSON,
  DeleteDaoProposalResponse,
  DeleteDaoProposalResponseFromJSON,
  DeleteDaoProposalResponseToJSON,
  GetDaoProposalTallyResponse,
  GetDaoProposalTallyResponseFromJSON,
  GetDaoProposalTallyResponseToJSON,
  GetDaoSubjectParticipationResponse,
  GetDaoSubjectParticipationResponseFromJSON,
  GetDaoSubjectParticipationResponseToJSON,
  ListDaoProposalsResponse,
  ListDaoProposalsResponseFromJSON,
  ListDaoProposalsResponseToJSON,
  SubjectIdRequest,
  SubjectIdRequestFromJSON,
  SubjectIdRequestToJSON,
} from '../models/index.ts';

export interface CreateDaoProposalOperationRequest {
  createDaoProposalRequest: CreateDaoProposalRequest;
}

export interface CreateDaoProposalFinaliseRequest {
  id: string;
}

export interface CreateDaoProposalOpenOperationRequest {
  id: string;
  createDaoProposalOpenRequest: CreateDaoProposalOpenRequest;
}

export interface CreateDaoProposalVetoOperationRequest {
  id: string;
  createDaoProposalVetoRequest: CreateDaoProposalVetoRequest;
}

export interface CreateDaoProposalVoteOperationRequest {
  id: string;
  createDaoProposalVoteRequest: CreateDaoProposalVoteRequest;
}

export interface DeleteDaoProposalRequest {
  id: string;
  subjectIdRequest?: SubjectIdRequest;
}

export interface GetDaoProposalTallyRequest {
  id: string;
}

export interface GetDaoSubjectParticipationRequest {
  subjectId: string;
}

export interface ListDaoProposalsRequest {
  status?: ListDaoProposalsStatusEnum;
  limit?: number;
}

export class DAOApi extends runtime.BaseAPI {

  /**
   * Requires staked CBX above `minProposeWeight`, and one in-flight proposal at a time. The limits bound a denial of ATTENTION rather than of service — attention is the resource a DAO actually runs on. `beneficiaryKind` is a CLOSED set and there is deliberately no stakers, holders, airdrop or distribution option. A proposal whose beneficiaries are the voters would be a self-payment, and a distribution decided by its own recipients is a dividend whatever it is called. The DAO decides WHAT to fund, never WHO gets paid. A `policy` proposal requests no funds and must omit the amount; every other kind must supply one. proposalKind (default spend) raises a Crossly Funding pool proposal instead: pool_allocation (beneficiary funding_pool, an amount), pool_parameter, spend_category or supplier_allowlist (beneficiary policy, with params). A passed pool proposal is applied by the operator; it never pays the voters.
   * Raise a proposal. Starts as a draft.
   */
  async createDaoProposalRaw(requestParameters: CreateDaoProposalOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDaoProposalResponse>> {
    if (requestParameters.createDaoProposalRequest === null || requestParameters.createDaoProposalRequest === undefined) {
      throw new runtime.RequiredError('createDaoProposalRequest','Required parameter requestParameters.createDaoProposalRequest was null or undefined when calling createDaoProposal.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals`,
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDaoProposalRequestToJSON(requestParameters.createDaoProposalRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDaoProposalResponseFromJSON(jsonValue));
  }

  /**
   * Requires staked CBX above `minProposeWeight`, and one in-flight proposal at a time. The limits bound a denial of ATTENTION rather than of service — attention is the resource a DAO actually runs on. `beneficiaryKind` is a CLOSED set and there is deliberately no stakers, holders, airdrop or distribution option. A proposal whose beneficiaries are the voters would be a self-payment, and a distribution decided by its own recipients is a dividend whatever it is called. The DAO decides WHAT to fund, never WHO gets paid. A `policy` proposal requests no funds and must omit the amount; every other kind must supply one. proposalKind (default spend) raises a Crossly Funding pool proposal instead: pool_allocation (beneficiary funding_pool, an amount), pool_parameter, spend_category or supplier_allowlist (beneficiary policy, with params). A passed pool proposal is applied by the operator; it never pays the voters.
   * Raise a proposal. Starts as a draft.
   */
  async createDaoProposal(requestParameters: CreateDaoProposalOperationRequest, initOverrides?: RequestInit): Promise<CreateDaoProposalResponse> {
    const response = await this.createDaoProposalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Normally unnecessary — the hourly sweep does it. Exposed so a result can be published immediately after a window closes rather than waiting for a tick. FINALISING RECORDS AN OUTCOME AND NOTHING ELSE. A passed proposal sets a status; disbursing still requires a campaign with a preview and a human approval, and there is no endpoint here that can move value.
   * Close a proposal whose window has passed and record the outcome.
   */
  async createDaoProposalFinaliseRaw(requestParameters: CreateDaoProposalFinaliseRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDaoProposalFinaliseResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDaoProposalFinalise.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals/{id}/finalise`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDaoProposalFinaliseResponseFromJSON(jsonValue));
  }

  /**
   * Normally unnecessary — the hourly sweep does it. Exposed so a result can be published immediately after a window closes rather than waiting for a tick. FINALISING RECORDS AN OUTCOME AND NOTHING ELSE. A passed proposal sets a status; disbursing still requires a campaign with a preview and a human approval, and there is no endpoint here that can move value.
   * Close a proposal whose window has passed and record the outcome.
   */
  async createDaoProposalFinalise(requestParameters: CreateDaoProposalFinaliseRequest, initOverrides?: RequestInit): Promise<CreateDaoProposalFinaliseResponse> {
    const response = await this.createDaoProposalFinaliseRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * ONLY THE PROPOSER may open their own draft. Opening puts something to a binding vote in somebody\'s name, and authorship and that decision both belong to them. Opening writes a per-subject voting-power snapshot and freezes the quorum denominator. Nothing recomputes either afterwards, which is what stops acquire-vote-sell. Refuses when nobody holds enough staked CBX to vote — opening then would guarantee a failed quorum, waste a week and read as the feature being broken.
   * Put your draft to a vote. Snapshots voting power.
   */
  async createDaoProposalOpenRaw(requestParameters: CreateDaoProposalOpenOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDaoProposalOpenResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDaoProposalOpen.');
    }

    if (requestParameters.createDaoProposalOpenRequest === null || requestParameters.createDaoProposalOpenRequest === undefined) {
      throw new runtime.RequiredError('createDaoProposalOpenRequest','Required parameter requestParameters.createDaoProposalOpenRequest was null or undefined when calling createDaoProposalOpen.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals/{id}/open`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDaoProposalOpenRequestToJSON(requestParameters.createDaoProposalOpenRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDaoProposalOpenResponseFromJSON(jsonValue));
  }

  /**
   * ONLY THE PROPOSER may open their own draft. Opening puts something to a binding vote in somebody\'s name, and authorship and that decision both belong to them. Opening writes a per-subject voting-power snapshot and freezes the quorum denominator. Nothing recomputes either afterwards, which is what stops acquire-vote-sell. Refuses when nobody holds enough staked CBX to vote — opening then would guarantee a failed quorum, waste a week and read as the feature being broken.
   * Put your draft to a vote. Snapshots voting power.
   */
  async createDaoProposalOpen(requestParameters: CreateDaoProposalOpenOperationRequest, initOverrides?: RequestInit): Promise<CreateDaoProposalOpenResponse> {
    const response = await this.createDaoProposalOpenRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * DELIBERATELY ASYMMETRIC. A veto exists for the illegal and the ruinous — funding something unlawful, or emptying the pool in a week. A power to pass would make every vote advisory theatre, because the outcome would always be whatever the operator preferred. An operator who can only say no cannot manufacture an outcome. The reason is MANDATORY and stored: an unexplained veto is indistinguishable from disliking the result, which is exactly what would destroy confidence in the mechanism. Expect it to be read.
   * Operator block. There is no matching power to PASS.
   */
  async createDaoProposalVetoRaw(requestParameters: CreateDaoProposalVetoOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDaoProposalVetoResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDaoProposalVeto.');
    }

    if (requestParameters.createDaoProposalVetoRequest === null || requestParameters.createDaoProposalVetoRequest === undefined) {
      throw new runtime.RequiredError('createDaoProposalVetoRequest','Required parameter requestParameters.createDaoProposalVetoRequest was null or undefined when calling createDaoProposalVeto.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals/{id}/veto`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDaoProposalVetoRequestToJSON(requestParameters.createDaoProposalVetoRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDaoProposalVetoResponseFromJSON(jsonValue));
  }

  /**
   * DELIBERATELY ASYMMETRIC. A veto exists for the illegal and the ruinous — funding something unlawful, or emptying the pool in a week. A power to pass would make every vote advisory theatre, because the outcome would always be whatever the operator preferred. An operator who can only say no cannot manufacture an outcome. The reason is MANDATORY and stored: an unexplained veto is indistinguishable from disliking the result, which is exactly what would destroy confidence in the mechanism. Expect it to be read.
   * Operator block. There is no matching power to PASS.
   */
  async createDaoProposalVeto(requestParameters: CreateDaoProposalVetoOperationRequest, initOverrides?: RequestInit): Promise<CreateDaoProposalVetoResponse> {
    const response = await this.createDaoProposalVetoRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Weight comes from the snapshot taken when the proposal opened, so staking afterwards grants no vote on it. Changing your mind is an UPDATE, not a second vote — a unique index makes double-counting impossible even if this logic were wrong. ABSTAIN counts toward turnout and not toward approval, which is the whole reason to offer it: it lets you help a proposal clear quorum without taking a side.
   * Cast or change a vote while the window is open.
   */
  async createDaoProposalVoteRaw(requestParameters: CreateDaoProposalVoteOperationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<CreateDaoProposalVoteResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling createDaoProposalVote.');
    }

    if (requestParameters.createDaoProposalVoteRequest === null || requestParameters.createDaoProposalVoteRequest === undefined) {
      throw new runtime.RequiredError('createDaoProposalVoteRequest','Required parameter requestParameters.createDaoProposalVoteRequest was null or undefined when calling createDaoProposalVote.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals/{id}/vote`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'POST',
      headers: headerParameters,
      query: queryParameters,
      body: CreateDaoProposalVoteRequestToJSON(requestParameters.createDaoProposalVoteRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => CreateDaoProposalVoteResponseFromJSON(jsonValue));
  }

  /**
   * Weight comes from the snapshot taken when the proposal opened, so staking afterwards grants no vote on it. Changing your mind is an UPDATE, not a second vote — a unique index makes double-counting impossible even if this logic were wrong. ABSTAIN counts toward turnout and not toward approval, which is the whole reason to offer it: it lets you help a proposal clear quorum without taking a side.
   * Cast or change a vote while the window is open.
   */
  async createDaoProposalVote(requestParameters: CreateDaoProposalVoteOperationRequest, initOverrides?: RequestInit): Promise<CreateDaoProposalVoteResponse> {
    const response = await this.createDaoProposalVoteRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Drafts only. Withdrawing an OPEN proposal would discard votes already cast, which is the proposer overruling the electorate — the thing the whole mechanism exists to prevent. An open proposal runs its window and gets a result. This exists so the one-in-flight limit is not a trap: without it a typo would lock somebody out of governance until the draft expired.
   * Withdraw your own DRAFT.
   */
  async deleteDaoProposalRaw(requestParameters: DeleteDaoProposalRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<DeleteDaoProposalResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling deleteDaoProposal.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    headerParameters['Content-Type'] = 'application/json';

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals/{id}`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'DELETE',
      headers: headerParameters,
      query: queryParameters,
      body: SubjectIdRequestToJSON(requestParameters.subjectIdRequest),
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => DeleteDaoProposalResponseFromJSON(jsonValue));
  }

  /**
   * Drafts only. Withdrawing an OPEN proposal would discard votes already cast, which is the proposer overruling the electorate — the thing the whole mechanism exists to prevent. An open proposal runs its window and gets a result. This exists so the one-in-flight limit is not a trap: without it a typo would lock somebody out of governance until the draft expired.
   * Withdraw your own DRAFT.
   */
  async deleteDaoProposal(requestParameters: DeleteDaoProposalRequest, initOverrides?: RequestInit): Promise<DeleteDaoProposalResponse> {
    const response = await this.deleteDaoProposalRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * `turnoutBps` is cast power over the frozen total, and counts abstentions. `approvalBps` is FOR over decisive votes, and does not. A proposal that misses quorum reports `expired` rather than `rejected` when finalised — \"nobody turned up\" and \"the room said no\" are different outcomes and a proposer deserves to know which happened.
   * The live count.
   */
  async getDaoProposalTallyRaw(requestParameters: GetDaoProposalTallyRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDaoProposalTallyResponse>> {
    if (requestParameters.id === null || requestParameters.id === undefined) {
      throw new runtime.RequiredError('id','Required parameter requestParameters.id was null or undefined when calling getDaoProposalTally.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals/{id}/tally`.replace(`{${"id"}}`, encodeURIComponent(String(requestParameters.id))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDaoProposalTallyResponseFromJSON(jsonValue));
  }

  /**
   * `turnoutBps` is cast power over the frozen total, and counts abstentions. `approvalBps` is FOR over decisive votes, and does not. A proposal that misses quorum reports `expired` rather than `rejected` when finalised — \"nobody turned up\" and \"the room said no\" are different outcomes and a proposer deserves to know which happened.
   * The live count.
   */
  async getDaoProposalTally(requestParameters: GetDaoProposalTallyRequest, initOverrides?: RequestInit): Promise<GetDaoProposalTallyResponse> {
    const response = await this.getDaoProposalTallyRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Every vote the subject cast (with the frozen weight it carried), the voting power snapshotted for it at each proposal open (oldest first) with that proposal total, and the latest snapshot share of the total in bps. Amounts are strings of base units. Read-only; the subject must belong to the calling merchant.
   * One holder\'s participation: votes, voting power over time, share.
   */
  async getDaoSubjectParticipationRaw(requestParameters: GetDaoSubjectParticipationRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<GetDaoSubjectParticipationResponse>> {
    if (requestParameters.subjectId === null || requestParameters.subjectId === undefined) {
      throw new runtime.RequiredError('subjectId','Required parameter requestParameters.subjectId was null or undefined when calling getDaoSubjectParticipation.');
    }

    const queryParameters: any = {};

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/subjects/{subjectId}/participation`.replace(`{${"subjectId"}}`, encodeURIComponent(String(requestParameters.subjectId))),
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => GetDaoSubjectParticipationResponseFromJSON(jsonValue));
  }

  /**
   * Every vote the subject cast (with the frozen weight it carried), the voting power snapshotted for it at each proposal open (oldest first) with that proposal total, and the latest snapshot share of the total in bps. Amounts are strings of base units. Read-only; the subject must belong to the calling merchant.
   * One holder\'s participation: votes, voting power over time, share.
   */
  async getDaoSubjectParticipation(requestParameters: GetDaoSubjectParticipationRequest, initOverrides?: RequestInit): Promise<GetDaoSubjectParticipationResponse> {
    const response = await this.getDaoSubjectParticipationRaw(requestParameters, initOverrides);
    return await response.value();
  }

  /**
   * Staked CBX decides what the events pool funds. Voting power is size x tenure — the same weighting the earn multiplier uses — and it is SNAPSHOTTED when a proposal opens, so staking after seeing one grants no vote on it. `totalVotingPower` is the frozen quorum denominator; recomputing it would let somebody move the bar after votes were cast. Amounts are strings of base units.
   * The proposal queue.
   */
  async listDaoProposalsRaw(requestParameters: ListDaoProposalsRequest, initOverrides?: RequestInit): Promise<runtime.ApiResponse<ListDaoProposalsResponse>> {
    const queryParameters: any = {};

    if (requestParameters.status !== undefined) {
      queryParameters['status'] = requestParameters.status;
    }

    if (requestParameters.limit !== undefined) {
      queryParameters['limit'] = requestParameters.limit;
    }

    const headerParameters: runtime.HTTPHeaders = {};

    if (this.configuration && this.configuration.accessToken) {
      const token = this.configuration.accessToken;
      const tokenString = await token("PersonalAccessToken", []);

      if (tokenString) {
        headerParameters["Authorization"] = `Bearer ${tokenString}`;
      }
    }
    const response = await this.request({
      path: `/v1/dao/proposals`,
      method: 'GET',
      headers: headerParameters,
      query: queryParameters,
    }, initOverrides);

    return new runtime.JSONApiResponse(response, (jsonValue) => ListDaoProposalsResponseFromJSON(jsonValue));
  }

  /**
   * Staked CBX decides what the events pool funds. Voting power is size x tenure — the same weighting the earn multiplier uses — and it is SNAPSHOTTED when a proposal opens, so staking after seeing one grants no vote on it. `totalVotingPower` is the frozen quorum denominator; recomputing it would let somebody move the bar after votes were cast. Amounts are strings of base units.
   * The proposal queue.
   */
  async listDaoProposals(requestParameters: ListDaoProposalsRequest = {}, initOverrides?: RequestInit): Promise<ListDaoProposalsResponse> {
    const response = await this.listDaoProposalsRaw(requestParameters, initOverrides);
    return await response.value();
  }

}

export enum ListDaoProposalsStatusEnum {
  Expired = 'expired',
  Draft = 'draft',
  Open = 'open',
  Rejected = 'rejected',
  Passed = 'passed',
  Vetoed = 'vetoed',
  Executed = 'executed'
}
