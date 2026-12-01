
import React from 'react';
import Card from './components/Card'

const App = () => {

  const jobs = [
    {
      brandLogo: "https://imgs.search.brave.com/zvBPv4dpVkZxQQ9WJnXfQQA3MYV6bKnEn4NICEjJqnc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9yYXcu/Z2l0aHVidXNlcmNv/bnRlbnQuY29tL2xv/YmVodWIvbG9iZS1p/Y29ucy9yZWZzL2hl/YWRzL21hc3Rlci9w/YWNrYWdlcy9zdGF0/aWMtcG5nL2xpZ2h0/L2dvb2dsZS1jb2xv/ci5wbmc",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Mountain View, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/QcktX0P58n5G9cxQYkDQ_Hj3BsHcfnjxTJzD3TNnFtw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/Yi53aWtpbWVkaWEu/b3JnL3dpa2lwZWRp/YS9jb21tb25zL3Ro/dW1iLzQvNDQvTWlj/cm9zb2Z0X2xvZ28u/c3ZnLzk2MHB4LU1p/Y3Jvc29mdF9sb2dv/LnN2Zy5wbmc_dXRt/X3NvdXJjZT1jb21t/b25zLndpa2ltZWRp/YS5vcmcmdXRtX2Nh/bXBhaWduPWluZGV4/JnV0bV9jb250ZW50/PXRodW1ibmFpbCZf/PTIwMjEwNzI5MDIx/MDQ5",
      companyName: "Microsoft",
      datePosted: "2 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Remote",
      pay: "$90,000/year",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/wrR3Xv7mZDE0EFwwarByHXJtEEBqCZbsem5GnNEfeCI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzM2L2Zm/LzcyLzM2ZmY3MmZj/OGQzMTBmMTM1M2Vj/YjJlNTg2MjI5NmFi/LmpwZw",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$75/hour",
      location: "Seattle, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/pae-kDsZpqvwKZcDcnHTveNjoQlSZ5nlOdMi7CSKVL0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hcHBs/ZS1sb2dvLTE5MTA2/MzM3LmpwZw",
      companyName: "Apple",
      datePosted: "1 day ago",
      post: "UI/UX Designer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$85/hour",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/E-2kRUN3gDNABVYhaJeeW5dXQdpPuAWDdbKSgGzw8RI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9yYXcu/Z2l0aHVidXNlcmNv/bnRlbnQuY29tL2xv/YmVodWIvbG9iZS1p/Y29ucy9yZWZzL2hl/YWRzL21hc3Rlci9w/YWNrYWdlcy9zdGF0/aWMtcG5nL2xpZ2h0/L21ldGEtY29sb3Iu/cG5n",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$65/hour",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/23j0KBK62XBGROr6qwL3WrOQBWaPCuSN3p3E3_1iH0Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE5Lzg3LzE1Lzcy/LzM2MF9GXzE5ODcx/NTcyMDlfalY5RjNJ/QmN6VjdzNU5aazBS/V3NxUk56dHhZYTdP/eWguanBn",
      companyName: "Netflix",
      datePosted: "4 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$110/hour",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/fAhSTqKoe9tQORkSVsePn8b7vxrJ3165DbOrr6XxuH0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZFhvajVEdUNF/L3cvNDAwL2gvNDAw/L3RoZW1lL2Rhcmsv/aWNvbi5qcGVnP2M9/MWJ4aWQ2NE11cDdh/Y3pld1NBWU1YJnQ9/MTc2NTk0NjE0MjEx/Nw",
      companyName: "NVIDIA",
      datePosted: "6 days ago",
      post: "AI/ML Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$100/hour",
      location: "Santa Clara, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/qQNdJ2CO6nsfRaY66g2ibaY6E7WnRDbjy-wqtzeARn4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9yYXcu/Z2l0aHVidXNlcmNv/bnRlbnQuY29tL2xv/YmVodWIvbG9iZS1p/Y29ucy9yZWZzL2hl/YWRzL21hc3Rlci9w/YWNrYWdlcy9zdGF0/aWMtYXZhdGFyL2F2/YXRhcnMvYWRvYmUu/d2VicA",
      companyName: "Adobe",
      datePosted: "2 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Remote",
      pay: "$80/hour",
      location: "San Jose, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/XQ2JtyylkJbSoQBguZJCY6XSjKNEOUm0xBZ5OQRV66w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzFmL2Ey/LzQ2LzFmYTI0NmE3/ZmIxZTIwNzJkZjhi/OGJmMGY4YjMwZDI2/LmpwZw",
      companyName: "IBM",
      datePosted: "7 days ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$75/hour",
      location: "New York, USA"
    },
    {
      brandLogo: "https://imgs.search.brave.com/_hnU_1oSpotOfa3IGm_bxVdj5e7opjq8R3pJN2BGnCU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzYxLzEvb3JhY2xl/LWxvZ28tcG5nX3Nl/ZWtsb2dvLTYxNDM5/OS5wbmc",
      companyName: "Oracle",
      datePosted: "3 days ago",
      post: "Java Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$70/hour",
      location: "Austin, USA"
    }
  ];

  return (
    <>
      <div className="parent">
        {jobs.map(function (elem, index) {
          return <div key={index}>
            <Card img={elem.brandLogo} company={elem.companyName} post={elem.post} pay={elem.pay} location={elem.location} datePosted={elem.datePosted} tag1={elem.tag1} tag2={elem.tag2} />

          </div>
        })}

      </div>
    </>
  );
};

export default App;
