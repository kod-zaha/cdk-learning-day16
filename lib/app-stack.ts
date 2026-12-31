import * as cdk from 'aws-cdk-lib/core';
import { Construct } from "constructs";
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as iam from 'aws-cdk-lib/aws-iam';

interface AppStackProps extends cdk.StackProps {
    vpcCidr: string,
    maxAzs: number,
    natGateways: number,
    instanceType:string,
    patchOperation: 'Install'|'Scan',
}

export class AppStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props: AppStackProps){
        super(scope,id,props);

        const vpc = new ec2.Vpc(this, 'AppVPC', {
            ipAddresses: ec2.IpAddresses.cidr(props.vpcCidr),
            maxAzs: props.maxAzs,
            natGateways: props.natGateways,
            subnetConfiguration: [
                {
                    name: 'Public',
                    subnetType: ec2.SubnetType.PUBLIC,
                    cidrMask: 24,
                },
                {
                    name: 'Private',
                    subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
                    cidrMask: 24,
                },
            ]
        });

        const sg = new ec2.SecurityGroup(this, 'SG', {
            vpc,
            allowAllOutbound: true,
        });

        const role = new iam.Role(this, 'role', {
            assumedBy: new iam.ServicePrincipal('ec2.amazonaws.com'),
            managedPolicies: [
                iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonSSMManagedInstanceCore'),
            ],
        });

        const instance = new ec2.Instance(this, 'Instance', {
            vpc,
            securityGroup: sg,
            role,
            vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS },
            instanceType: new ec2.InstanceType(props.instanceType),
            machineImage: ec2.MachineImage.latestAmazonLinux2023(),
        }) 
    }
}















