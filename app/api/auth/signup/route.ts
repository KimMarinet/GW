import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hash } from 'bcryptjs';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { login_id, password, name, email } = body;

        // Basic validation
        if (!login_id || !password || !name) {
            return NextResponse.json(
                { message: '필수 정보를 모두 입력해주세요.' },
                { status: 400 }
            );
        }

        // Check if user already exists (login_id)
        const existingUserById = await prisma.employee.findUnique({
            where: { login_id },
        });

        if (existingUserById) {
            return NextResponse.json(
                { message: '이미 사용 중인 아이디입니다.' },
                { status: 409 }
            );
        }

        // Check if user already exists (email) - if email is provided
        if (email) {
            const existingUserByEmail = await prisma.employee.findUnique({
                where: { email },
            });

            if (existingUserByEmail) {
                return NextResponse.json(
                    { message: '이미 등록된 이메일입니다.' },
                    { status: 409 }
                );
            }
        }

        // Hash password
        const hashedPassword = await hash(password, 10);

        // Create new employee
        // Note: Providing default values for required fields that are not in the signup form
        // assuming dept_id and position_id are required by schema but handled here with defaults
        // Adjust these defaults based on your actual business logic or schema requirements
        const newEmployee = await prisma.employee.create({
            data: {
                login_id,
                password: hashedPassword,
                name,
                email: email || null,
                dept_id: 1, // Default department (e.g., 'General' or 'Unassigned')
                position_id: 1, // Default position (e.g., 'Staff' or 'Pending')
                join_date: new Date(),
            },
        });

        return NextResponse.json(
            { message: '회원가입이 완료되었습니다.', user: { id: newEmployee.employee_id, name: newEmployee.name } },
            { status: 201 }
        );

    } catch (error: any) {
        console.error('Signup Error:', error);
        return NextResponse.json(
            { message: '회원가입 중 오류가 발생했습니다.', error: error.message },
            { status: 500 }
        );
    }
}
