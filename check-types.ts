
import { Prisma } from '@prisma/client'

// This will fail compile if email is not in EmployeeWhereUniqueInput
const check: Prisma.EmployeeWhereUniqueInput = { email: 'test@example.com' }

console.log('Types are correct')
