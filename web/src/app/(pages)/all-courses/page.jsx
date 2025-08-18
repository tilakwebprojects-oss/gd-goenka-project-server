import CertificateOne from '@/components/CertificateOne'
import ExploreCourseOne from '@/components/ExploreCourseOne'
import FooterOne from '@/components/FooterOne'
import HeaderOne from '@/components/HeaderOne'
import Animation from '@/helper/Animation'
import React from 'react'

const page = () => {
  return (
    <>
    <HeaderOne/>
    <Animation/>
    <ExploreCourseOne/>
    <CertificateOne/>
    <FooterOne/>
    </>
  )
}

export default page
