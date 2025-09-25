import * as zod from 'zod'



export const RegisterSchema = zod.object({
    name: zod.string().nonempty('name is required').min(3,'name minmum 3 chars').max(15,'name max 15chars'),
    email: zod.email('email must be valid').nonempty('email is requird'),
    password: zod.string().nonempty('pass is requird').regex(/^[A-Za-z0-9]{5,}$/ , 'pass must start with capital letter followed by atleast 5 chars'),
    rePassword: zod.string().nonempty('pass is requird').regex(/^[A-Za-z0-9]{5,}$/ , 'pass must start with capital letter followed by atleast 5 chars'),
    phone: zod.string().nonempty('phone is required').regex(/^01[0125][0-9]{8}$/ , 'phone must be egyptian number')
}).refine((object)=> object.password == object.rePassword ,{
    path:['rePassword'],
    error: 'password dont match'
} )




export const LoginSchema = zod.object({
    email: zod.email('email must be valid').nonempty('email is requird'),
    password: zod.string().nonempty('pass is requird').regex(/^[A-Za-z0-9]{5,}$/ , 'pass must start with capital letter followed by atleast 5 chars'),
})



export const ForgetSchema = zod.object({
    email: zod.email('email must be valid').nonempty('email is requird'),
})



export const VerifySchema = zod.object({
    resetCode: zod.string('').nonempty('email is requird'),
})


export const ResetSchema = zod.object({
    email: zod.email('').nonempty('email is requird'),
   newPassword: zod.string().nonempty('pass is requird').regex(/^[A-Za-z0-9]{5,}$/ , 'pass must start with capital letter followed by atleast 5 chars'),
})



export type RegisterType = zod.infer< typeof RegisterSchema >
export type LoginType = zod.infer< typeof LoginSchema >
export type ForgetType = zod.infer< typeof ForgetSchema >
export type VerifyType = zod.infer< typeof VerifySchema >
export type ResetType = zod.infer< typeof ResetSchema >