import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient({
    log: ['info', 'warn', 'error'],
})

async function main() {
    // 1. Create Department
    const dept = await prisma.department.create({
        data: {
            dept_name: '개발팀',
        }
    })

    // 2. Create Position
    const pos = await prisma.position.create({
        data: {
            position_name: '팀장',
        }
    })

    // 3. Create Admin User
    const hashedPassword = await hash('admin1234', 10)

    const user = await prisma.employee.upsert({
        where: { login_id: 'admin' },
        update: {},
        create: {
            login_id: 'admin',
            password: hashedPassword,
            name: '관리자',
            dept_id: dept.dept_id,
            position_id: pos.position_id
        },
    })

    console.log('Seed data created:', { user })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
