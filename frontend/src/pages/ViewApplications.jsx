import React from 'react'
import { useNavigate } from 'react-router-dom'
import ActionBar from '../components/layout/ActionBar'
import ApplicationList from '../components/applications/ApplicationList'
import Button from '../components/common/Button'
import { Plus } from 'lucide-react'

const MOCK_APPLICATIONS = [
  { id: 1, application_number: 'LS-20240420-A1B2', customer_name: 'Priya Sharma', customer_pan: 'ABCPS1234F', partner_name: 'Axis Bank', loan_amount: 800000, status: 'approved', current_stage: 'sanction', created_at: '2024-04-20' },
  { id: 2, application_number: 'LS-20240419-C3D4', customer_name: 'Rahul Mehta', customer_pan: 'DFRM4567G', partner_name: 'HDFC Bank', loan_amount: 1200000, status: 'pending', current_stage: 'bre', created_at: '2024-04-19' },
  { id: 3, application_number: 'LS-20240419-E5F6', customer_name: 'Sneha Kapoor', customer_pan: 'HJSK7890P', partner_name: 'ICICI Bank', loan_amount: 500000, status: 'rejected', current_stage: 'bre', created_at: '2024-04-19' },
  { id: 4, application_number: 'LS-20240418-G7H8', customer_name: 'Amit Singh', customer_pan: 'KLSA2345Q', partner_name: 'Kotak Mahindra', loan_amount: 2000000, status: 'disbursed', current_stage: 'disbursement', created_at: '2024-04-18' },
  { id: 5, application_number: 'LS-20240418-I9J0', customer_name: 'Deepika Rao', customer_pan: 'MNDR6789R', partner_name: 'Yes Bank', loan_amount: 750000, status: 'sanctioned', current_stage: 'sanction', created_at: '2024-04-18' },
  { id: 6, application_number: 'LS-20240417-K1L2', customer_name: 'Vikram Nair', customer_pan: 'OPVN1234S', partner_name: 'Axis Bank', loan_amount: 1500000, status: 'pending', current_stage: 'intake', created_at: '2024-04-17' },
  { id: 7, application_number: 'LS-20240417-M3N4', customer_name: 'Ananya Patel', customer_pan: 'QRAP5678T', partner_name: 'HDFC Bank', loan_amount: 600000, status: 'approved', current_stage: 'offer', created_at: '2024-04-17' },
  { id: 8, application_number: 'LS-20240416-O5P6', customer_name: 'Suresh Kumar', customer_pan: 'STSK9012U', partner_name: 'ICICI Bank', loan_amount: 3000000, status: 'pending', current_stage: 'bre', created_at: '2024-04-16' },
  { id: 9, application_number: 'LS-20240416-Q7R8', customer_name: 'Pooja Agarwal', customer_pan: 'UVPA3456V', partner_name: 'Kotak Mahindra', loan_amount: 400000, status: 'approved', current_stage: 'sanction', created_at: '2024-04-16' },
  { id: 10, application_number: 'LS-20240415-S9T0', customer_name: 'Arjun Reddy', customer_pan: 'WXAR7890W', partner_name: 'Yes Bank', loan_amount: 900000, status: 'rejected', current_stage: 'bre', created_at: '2024-04-15' },
  { id: 11, application_number: 'LS-20240415-U1V2', customer_name: 'Meera Joshi', customer_pan: 'YZMJ2345X', partner_name: 'Axis Bank', loan_amount: 1100000, status: 'pending', current_stage: 'intake', created_at: '2024-04-15' },
  { id: 12, application_number: 'LS-20240414-W3X4', customer_name: 'Karan Malhotra', customer_pan: 'ABKM6789Y', partner_name: 'HDFC Bank', loan_amount: 2500000, status: 'disbursed', current_stage: 'disbursement', created_at: '2024-04-14' },
]

export default function ViewApplications() {
  const navigate = useNavigate()

  return (
    <div>
      <ActionBar
        title="Applications"
        subtitle={`${MOCK_APPLICATIONS.length} total applications`}
      >
        <Button icon={<Plus size={14} />} onClick={() => navigate('/applications/new')}>
          Create Application
        </Button>
      </ActionBar>

      <ApplicationList data={MOCK_APPLICATIONS} />
    </div>
  )
}
