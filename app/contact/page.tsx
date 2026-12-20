import ContactForm from './ContactForm'
export default async function Contact({searchParams}:{searchParams:Promise<{request?:string}>}){
 const resume=(await searchParams).request==='resume'
 return <ContactForm key={String(resume)} resume={resume}/>
}
