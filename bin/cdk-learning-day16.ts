#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { CdkLearningDay16Stack } from '../lib/cdk-learning-day16-stack';
import { AppStack } from '../lib/app-stack';

const app = new cdk.App();
new CdkLearningDay16Stack(app, 'CdkLearningDay16Stack', {
  /* If you don't specify 'env', this stack will be environment-agnostic.
   * Account/Region-dependent features and context lookups will not work,
   * but a single synthesized template can be deployed anywhere. */

  /* Uncomment the next line to specialize this stack for the AWS Account
   * and Region that are implied by the current CLI configuration. */
  // env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },

  /* Uncomment the next line if you know exactly what Account and Region you
   * want to deploy the stack to. */
  // env: { account: '123456789012', region: 'us-east-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});


new AppStack(app, 'AppStack-dev', {
  vpcCidr: '10.0.0.0/16',
  maxAzs: 1,
  natGateways: 1,
  instanceType: 't3.micro',
  patchOperation: 'Install',
});

new AppStack(app, 'AppStack-prod', {
  vpcCidr: '10.1.0.0/16',
  maxAzs: 2,
  natGateways: 2,
  instanceType: 't3.small',
  patchOperation: 'Scan',
});
