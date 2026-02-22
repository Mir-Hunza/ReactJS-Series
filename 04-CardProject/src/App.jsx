import React from 'react'
import Card from './components/card'
import User from './components/user'

const App = () => {

  const jobOpenings = [
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJg75LWB1zIJt1VTZO7O68yKciaDSkk3KMdw&s",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Mumbai, India",
    link: "https://www.google.com"
  },
  {
    brandlogo: "https://e7.pngegg.com/pngimages/949/742/png-clipart-apple-logo-alluring-apple-company-heart.png",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Mumbai, India",
    link: "https://www.apple.com"
  },
  {
    brandlogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 40,
    location: "Mumbai, India",
    link: "https://www.amazon.com"
  },
  {
    brandlogo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg?semt=ais_hybrid&w=740&q=80",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Mumbai, India",
    link: "https://www.meta.com"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHJf753Rx20Bt8kiOWV7ArT8HbneBAe0V-MMD6ON0p3zbPOYvb7w1patdV_6BgUitdQEw&usqp=CAU",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 80,
    location: "Mumbai, India",
    link: "https://www.netflix.com"
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 60,
    location: "Mumbai, India", 
    link: "https://www.microsoft.com"
  },
  {
    brandlogo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
    companyName: "NVIDIA",
    datePosted: "6 weeks ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 85,
    location: "Mumbai, India",
    link: "https://www.nvidia.com"
  },
  {
    brandlogo: "https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Logomark%26Wordmark2-Dark-Background-Logo.wine.svg",
    companyName: "Tesla",
    datePosted: "8 days ago",
    post: "Software Engineer – Autopilot",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 75,
    location: "Mumbai, India",
    link: "https://www.tesla.com"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSxMw_uayIkRD5kS-6ZLdRHa7uoVwK5hzAsg&s",
    companyName: "Adobe",
    datePosted: "10 weeks ago",
    post: "UI/UX Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 35,
    location: "Mumbai, India",
    link: "https://www.adobe.com"
  },
  {
    brandlogo: "https://substackcdn.com/image/fetch/$s_!-PgT!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F086b34a4-c561-4e62-9479-4812e86a67c2_1200x1200.png",
    companyName: "IBM",
    datePosted: "2 months ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 50,
    location: "Mumbai, India",
    link: "https://www.ibm.com"
  }
];

  return (
    <div className='parent'>
      
      {jobOpenings.map(function(elem, idx){
        return <Card key={idx} company={elem.companyName} post={elem.post} brandlogo={elem.brandlogo} datePosted={elem.datePosted} pay={elem.pay} tag1={elem.tag1} tag2={elem.tag2} location={elem.location} link={elem.link} />
      })}

    </div>
  )
}

export default App
