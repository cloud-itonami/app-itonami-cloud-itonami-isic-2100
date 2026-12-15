import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingBatch } from './ManufacturingBatch.js';
import type { ManufacturingGovernorPolicy } from './ManufacturingGovernorPolicy.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PharmaAdvisorSession {
  export type PropertyKeys =
    | 'createdAt'
    | 'draftCount'
    | 'egressPermitted'
    | 'endedAt'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApprovalRate'
    | 'modelVersion'
    | 'sessionId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly draftedBatches: ManufacturingBatch.ObjectSet;
    readonly policy: $SingleLinkAccessor<ManufacturingGovernorPolicy>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftCount'
     */
    readonly draftCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndedAt'
     */
    readonly endedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApprovalRate'
     */
    readonly governorApprovalRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelVersion'
     */
    readonly modelVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PharmaAdvisorSession, PharmaAdvisorSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PharmaAdvisorSession.Props = keyof PharmaAdvisorSession.Props,
  > = $Osdk.Instance<PharmaAdvisorSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PharmaAdvisorSession.Props = keyof PharmaAdvisorSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PharmaAdvisorSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PharmaAdvisorSession';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PharmaAdvisorSession.ObjectSet;
    props: PharmaAdvisorSession.Props;
    linksType: PharmaAdvisorSession.Links;
    strictProps: PharmaAdvisorSession.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PharmaAdvisorSession';
    description: 'An LLM advisor session that drafts batch-record assembly, citation checks, and deviation summaries under governor oversight.';
    displayName: 'Pharma Advisor Session';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      draftedBatches: $ObjectMetadata.Link<ManufacturingBatch, true>;
      policy: $ObjectMetadata.Link<ManufacturingGovernorPolicy, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftCount'
       */
      draftCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndedAt'
       */
      endedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApprovalRate'
       */
      governorApprovalRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelVersion'
       */
      modelVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PharmaAdvisorSession';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PharmaAdvisorSession = {
  type: 'object',
  apiName: 'PharmaAdvisorSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PharmaAdvisorSession',
  },
} satisfies PharmaAdvisorSession & { internalDoNotUseMetadata: { rid: string } } as PharmaAdvisorSession;
