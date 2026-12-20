export const topics = ['General inquiry','Job opportunity','Research collaboration','Project proposal','Speaking or teaching','Resume request']
export interface Inquiry {
  name:string
  email:string
  subject:string
  organization:string
  message:string
}
export function inquiryFields(form:Inquiry){
  const clean=(value:string)=>value.trim().replace(/\s+/g,' ')
  const name=clean(form.name)
  const organization=clean(form.organization)
  const topic=topics.includes(form.subject)?form.subject:topics[0]
  const email=form.email.trim()
  if(!name||!form.message.trim()||!email||/[\r\n]/.test(email))return null
  return {
    from_name:'Nikhil K Rohidekar | Portfolio',
    subject:'[Portfolio] '+topic+' — '+name+(organization?' · '+organization:''),
    replyto:email,
    topic,
    name,
    ...(organization?{organization}:{}),
    email,
    message:form.message.trim()
  }
}
